"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/site";
import { projectPreview, projectThumb, site } from "@/lib/site";
import { STAGE_FRAG, VERT } from "./glsl";

/**
 * LA SCÈNE EN GRAIN — l'accueil tout entier.
 *
 * Un seul canvas plein écran, collé pendant tout le défilement. Le nom se
 * compose en grain ; en défilant, ses grains se dispersent et se rassemblent
 * pour former le premier film, plein cadre ; puis chaque film se défait et
 * devient le suivant. La main disperse la matière, texte ou image. Quand un
 * film est posé, son extrait prend le relais de l'image.
 */

const INK: [number, number, number] = [0.125, 0.102, 0.071];
const PAPER: [number, number, number] = [0.988, 0.984, 0.973];
const MAX_PTS = 8;

type Source = {
  kind: 0 | 1;
  tex: WebGLTexture | null;
  w: number;
  h: number;
  video: HTMLVideoElement | null;
  vtex: WebGLTexture | null;
};

const smooth = (t: number) => t * t * (3 - 2 * t);

class StageRenderer {
  private gl: WebGL2RenderingContext | null = null;
  private prog: WebGLProgram | null = null;
  private u: Record<string, WebGLUniformLocation | null> = {};
  private blank: WebGLTexture | null = null;
  private maskCanvas = document.createElement("canvas");
  private sources: Source[] = [];
  private raf = 0;
  private start = performance.now();
  private introStart = -1;
  private target = 0;
  private s = 0;
  private lastFrame = performance.now();
  private pts = new Float32Array(MAX_PTS * 3);
  private ptHead = 0;
  private reduced = false;
  private paused = false;
  private dpr = 1;
  private lines: string[] = [];
  private family = "serif";
  onFrame: ((s: number) => void) | null = null;

  constructor(
    private canvas: HTMLCanvasElement,
    count: number,
  ) {
    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "high-performance",
    });
    if (!gl) return;
    this.gl = gl;
    if (!this.build()) {
      this.gl = null;
      return;
    }
    for (let i = 0; i < count; i++) {
      this.sources.push({ kind: i === 0 ? 0 : 1, tex: null, w: 1, h: 1, video: null, vtex: null });
    }
    this.loop();
  }

  get ok() {
    return this.gl !== null;
  }

  private build(): boolean {
    const gl = this.gl!;
    const mk = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        if (process.env.NODE_ENV !== "production") console.warn(gl.getShaderInfoLog(sh));
        return null;
      }
      return sh;
    };
    const vs = mk(gl.VERTEX_SHADER, VERT);
    const fs = mk(gl.FRAGMENT_SHADER, STAGE_FRAG);
    if (!vs || !fs) return false;
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
    this.prog = prog;
    gl.useProgram(prog);
    for (const n of [
      "uTexA", "uTexB", "uSizeA", "uSizeB", "uKindA", "uKindB",
      "uRes", "uTime", "uProg", "uReduced", "uPts", "uInk", "uPaper",
    ]) {
      this.u[n] = gl.getUniformLocation(prog, n);
    }
    gl.uniform1i(this.u.uTexA, 0);
    gl.uniform1i(this.u.uTexB, 1);
    gl.uniform3f(this.u.uInk, ...INK);
    gl.uniform3f(this.u.uPaper, ...PAPER);

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    this.blank = this.newTexture();
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0]));
    return true;
  }

  private newTexture() {
    const gl = this.gl!;
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    return tex;
  }

  // ── Le nom ──────────────────────────────────────────────────────────

  setName(lines: string[], family: string) {
    this.lines = lines;
    this.family = family;
    this.drawMask();
  }

  private drawMask() {
    const gl = this.gl;
    const src = this.sources[0];
    if (!gl || !src || !this.lines.length) return;
    const w = this.canvas.width;
    const h = this.canvas.height;
    if (w < 2 || h < 2) return;
    const mc = this.maskCanvas;
    mc.width = w;
    mc.height = h;
    const ctx = mc.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);

    const gutterCss = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--gutter")) || 24;
    const gutter = gutterCss * this.dpr;
    const cssW = w / this.dpr;
    const cssH = h / this.dpr;
    const lineH = 0.86;
    let size = Math.min(cssW * 0.9, (cssH * 0.62) / (this.lines.length * lineH));
    ctx.font = `400 100px ${this.family}`;
    const widest = Math.max(...this.lines.map((l) => ctx.measureText(l).width)) / 100;
    size = Math.max(40, Math.min(size, (cssW - 2 * gutterCss) / widest));
    const px = size * this.dpr;
    ctx.font = `400 ${px}px ${this.family}`;
    ctx.fillStyle = "#000";
    ctx.textBaseline = "alphabetic";
    const bottom = h - gutter * 1.15;
    const n = this.lines.length;
    this.lines.forEach((line, i) => {
      ctx.fillText(line, gutter - px * 0.04, bottom - (n - 1 - i) * px * lineH);
    });

    if (!src.tex) src.tex = this.newTexture();
    gl.bindTexture(gl.TEXTURE_2D, src.tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, mc);
    src.w = w;
    src.h = h;
  }

  // ── Les films ───────────────────────────────────────────────────────

  loadImage(i: number, url: string) {
    const gl = this.gl;
    const src = this.sources[i];
    if (!gl || !src || src.tex) return;
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      if (!this.gl) return;
      const tex = this.newTexture();
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      src.tex = tex;
      src.w = img.naturalWidth;
      src.h = img.naturalHeight;
    };
    img.src = url;
  }

  attachVideo(i: number, video: HTMLVideoElement | null) {
    const src = this.sources[i];
    if (src) src.video = video;
  }

  // ── Pilotage ────────────────────────────────────────────────────────

  begin() {
    if (this.introStart < 0) this.introStart = performance.now();
  }
  setScroll(s: number) {
    this.target = s;
  }
  touch(x: number, y: number, force = 1) {
    const i = this.ptHead * 3;
    this.pts[i] = x;
    this.pts[i + 1] = y;
    this.pts[i + 2] = Math.max(this.pts[i + 2], force);
    this.ptHead = (this.ptHead + 1) % MAX_PTS;
  }
  setReduced(v: boolean) {
    this.reduced = v;
  }
  setPaused(v: boolean) {
    this.paused = v;
  }

  resize() {
    const gl = this.gl;
    if (!gl) return;
    this.dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.max(1, Math.round(this.canvas.clientWidth * this.dpr));
    const h = Math.max(1, Math.round(this.canvas.clientHeight * this.dpr));
    if (this.canvas.width === w && this.canvas.height === h) return;
    this.canvas.width = w;
    this.canvas.height = h;
    gl.viewport(0, 0, w, h);
    this.drawMask();
  }

  /** Texture et dimensions à utiliser pour une source (image ou extrait). */
  private bindSource(unit: number, src: Source | null): [number, number, number] {
    const gl = this.gl!;
    gl.activeTexture(unit === 0 ? gl.TEXTURE0 : gl.TEXTURE1);
    if (!src || !src.tex) {
      gl.bindTexture(gl.TEXTURE_2D, this.blank);
      return [0, 1, 1];
    }
    const v = src.video;
    if (v && !v.paused && v.readyState >= 2 && v.videoWidth > 0) {
      if (!src.vtex) src.vtex = this.newTexture();
      gl.bindTexture(gl.TEXTURE_2D, src.vtex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, v);
      return [1, v.videoWidth, v.videoHeight];
    }
    gl.bindTexture(gl.TEXTURE_2D, src.tex);
    return [src.kind, src.w, src.h];
  }

  private loop = () => {
    this.raf = requestAnimationFrame(this.loop);
    const gl = this.gl;
    if (!gl || !this.prog || this.paused || document.hidden) return;
    const now = performance.now();
    const t = (now - this.start) / 1000;

    // Suivi du défilement lissé, calé sur le temps réel (et non sur le nombre
    // d'images) : même inertie sur une machine lente que sur une rapide.
    const dt = Math.min(0.1, (now - this.lastFrame) / 1000);
    this.lastFrame = now;
    this.s = this.reduced ? this.target : this.s + (this.target - this.s) * (1 - Math.exp(-dt * 10));
    if (Math.abs(this.target - this.s) < 0.0005) this.s = this.target;
    this.onFrame?.(this.s);

    const n = this.sources.length;
    let a: Source | null;
    let b: Source | null;
    let p: number;
    const intro =
      this.introStart < 0 ? 0 : Math.min(1, (now - this.introStart) / (this.reduced ? 300 : 2600));
    if (intro < 1 && this.s < 0.02) {
      // Ouverture : la feuille est vierge, le nom se dépose.
      a = null;
      b = this.sources[0];
      p = 1 - Math.pow(1 - intro, 2);
    } else {
      const i = Math.min(Math.floor(this.s), Math.max(0, n - 2));
      const f = Math.min(1, Math.max(0, this.s - i));
      a = this.sources[i];
      b = this.sources[i + 1] ?? null;
      // Chaque chapitre a un palier : la matière ne bouge qu'au milieu.
      p = smooth(Math.min(1, Math.max(0, (f - 0.18) / 0.64)));
    }
    const fade = Math.pow(0.955, dt * 60);
    for (let i = 2; i < this.pts.length; i += 3) this.pts[i] *= fade;

    gl.useProgram(this.prog);
    const [ka, wa, ha] = this.bindSource(0, a);
    const [kb, wb, hb] = this.bindSource(1, b);
    gl.uniform1f(this.u.uKindA, ka);
    gl.uniform1f(this.u.uKindB, kb);
    gl.uniform2f(this.u.uSizeA, wa, ha);
    gl.uniform2f(this.u.uSizeB, wb, hb);
    gl.uniform2f(this.u.uRes, this.canvas.width, this.canvas.height);
    gl.uniform1f(this.u.uTime, t);
    gl.uniform1f(this.u.uProg, p);
    gl.uniform1f(this.u.uReduced, this.reduced ? 1 : 0);
    gl.uniform3fv(this.u.uPts, this.pts);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  destroy() {
    cancelAnimationFrame(this.raf);
    const gl = this.gl;
    if (!gl) return;
    for (const s of this.sources) {
      if (s.tex) gl.deleteTexture(s.tex);
      if (s.vtex) gl.deleteTexture(s.vtex);
    }
    if (this.blank) gl.deleteTexture(this.blank);
    if (this.prog) gl.deleteProgram(this.prog);
    this.gl = null;
  }
}

export function GrainStage({ projects, lines = ["Mauvais", "Grain"] }: { projects: Project[]; lines?: string[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const probeRef = useRef<HTMLSpanElement>(null);
  const layersRef = useRef<(HTMLDivElement | null)[]>([]);
  const videosRef = useRef<(HTMLVideoElement | null)[]>([]);
  const barRef = useRef<HTMLDivElement>(null);
  const [gl, setGl] = useState<boolean | null>(null);
  const count = projects.length + 1; // le nom + les films

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const probe = probeRef.current;
    if (!root || !canvas || !probe) return;
    const r = new StageRenderer(canvas, count);
    if (!r.ok) {
      setGl(false);
      r.destroy();
      return;
    }
    let alive = true;
    const html = document.documentElement;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const applyMq = () => r.setReduced(mq.matches);
    applyMq();
    mq.addEventListener("change", applyMq);

    // Le nom : dessiné avec la police du logotype une fois chargée.
    const family = getComputedStyle(probe).fontFamily;
    const primary = family.split(",")[0].trim();
    const ready: Promise<unknown> =
      document.fonts?.load(`400 100px ${primary}`).catch(() => undefined) ?? Promise.resolve();
    Promise.race([ready, new Promise((res) => setTimeout(res, 1500))]).then(() => {
      if (!alive) return;
      r.resize();
      r.setName(lines, family);
      setGl(true);
      r.begin();
    });

    // Les images : les deux premières tout de suite, le reste juste après.
    projects.slice(0, 2).forEach((p, i) => r.loadImage(i + 1, projectThumb(p)));
    const later = setTimeout(() => {
      projects.slice(2).forEach((p, i) => r.loadImage(i + 3, projectThumb(p)));
    }, 1200);

    // Défilement → position dans la scène (0 = le nom, 1…n = les films).
    let inView = true;
    const onScroll = () => {
      const b = root.getBoundingClientRect();
      const vh = window.innerHeight;
      r.setScroll(Math.min(count - 1, Math.max(0, -b.top / vh)));
      const vis = b.bottom > 0 && b.top < vh;
      if (vis !== inView) {
        inView = vis;
        r.setPaused(!vis);
        if (!vis) {
          videosRef.current.forEach((v) => v?.pause());
          html.dataset.hero = "0";
          html.dataset.onImage = "0";
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const ro = new ResizeObserver(() => r.resize());
    ro.observe(canvas);

    // À chaque image : calques de texte, barre, extrait vidéo, couleur de nav.
    let lastK = -1;
    let lastNear = false;
    r.onFrame = (s) => {
      const k = Math.round(s);
      layersRef.current.forEach((el, i) => {
        if (!el) return;
        const o = Math.max(0, 1 - Math.abs(s - i) * 3.2);
        el.style.opacity = o.toFixed(3);
        el.style.transform = `translate3d(0, ${((s - i) * -36).toFixed(1)}px, 0)`;
        el.style.pointerEvents = o > 0.6 ? "auto" : "none";
        el.style.visibility = o <= 0 ? "hidden" : "visible";
      });
      if (barRef.current) barRef.current.style.transform = `scaleX(${(s / (count - 1)).toFixed(4)})`;
      const near = Math.abs(s - k) < 0.1;
      if (k !== lastK || near !== lastNear) {
        lastK = k;
        lastNear = near;
        if (inView) {
          html.dataset.hero = k === 0 ? "1" : "0";
          html.dataset.onImage = k >= 1 ? "1" : "0";
        }
        videosRef.current.forEach((v, i) => {
          if (!v) return;
          const p = projects[i];
          const src = p && projectPreview(p);
          if (i === k - 1 && near && src && !mq.matches) {
            if (!v.src) v.src = src;
            r.attachVideo(i + 1, v);
            v.play().catch(() => {});
          } else {
            v.pause();
          }
        });
      }
    };

    // La main disperse la matière.
    let last = { x: 0, y: 0, t: 0 };
    const touch = (cx: number, cy: number, force: number) => {
      const b = canvas.getBoundingClientRect();
      r.touch((cx - b.left) / b.width, 1 - (cy - b.top) / b.height, force);
    };
    const onMove = (e: PointerEvent) => {
      if (!inView) return;
      const now = performance.now();
      const speed = Math.min(1, Math.hypot(e.clientX - last.x, e.clientY - last.y) / Math.max(1, now - last.t) / 1.2);
      last = { x: e.clientX, y: e.clientY, t: now };
      if (e.pointerType === "mouse" && speed < 0.02) return;
      touch(e.clientX, e.clientY, 0.55 + 0.45 * speed);
    };
    const onDown = (e: PointerEvent) => inView && touch(e.clientX, e.clientY, 1);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });

    return () => {
      alive = false;
      clearTimeout(later);
      mq.removeEventListener("change", applyMq);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      ro.disconnect();
      delete html.dataset.hero;
      delete html.dataset.onImage;
      r.destroy();
    };
  }, [count, lines, projects]);

  const num = (i: number) => String(i + 1).padStart(2, "0");

  // Sans WebGL : la même page, en simple. Le nom, puis les films en grand.
  if (gl === false) {
    return (
      <section aria-label="Films">
        <div className="gutter flex min-h-[100dvh] flex-col justify-end pb-[calc(var(--gutter)*1.15)]">
          <h1 className="t-giant m-0">
            {lines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </h1>
        </div>
        {projects.map((p, i) => (
          <Link key={p.slug} href={`/realisations/${p.slug}`} className="relative block h-[100dvh]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={projectThumb(p)} alt={p.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <span className="t-giant absolute bottom-[var(--gutter)] left-[var(--gutter)] text-[var(--color-paper)]">{p.title}</span>
            <span className="t-legend absolute left-[var(--gutter)] top-[calc(var(--nav-h)+8px)] text-[var(--color-paper)]">{num(i)}</span>
          </Link>
        ))}
      </section>
    );
  }

  return (
    <section ref={rootRef} style={{ height: `${count * 100}dvh` }} className="relative" aria-label="Mauvais Grain — films">
      <div className="sticky top-0 h-[100dvh] overflow-hidden touch-pan-y">
        <span ref={probeRef} className="font-wide pointer-events-none absolute h-px w-px opacity-0" aria-hidden>
          A
        </span>
        <canvas ref={canvasRef} className={`gl ${gl ? "is-on" : ""}`} aria-hidden />

        {/* Calque 0 : le nom (lisible par tous, le grain le dessine à l'écran). */}
        <div
          ref={(el) => {
            layersRef.current[0] = el;
          }}
          className="absolute inset-0"
        >
          <h1 className="sr-only">{lines.join(" ")}</h1>
          <div className="t-legend absolute right-[var(--gutter)] top-[calc(var(--nav-h)+8px)] text-right">
            <p>Studio de production vidéo</p>
            <p>
              {site.city} — depuis {site.founded}
            </p>
          </div>
          <p className="t-legend absolute bottom-[calc(var(--gutter)*1.15)] right-[var(--gutter)] text-right">Défiler ↓</p>
        </div>

        {/* Calques 1…n : un film, plein cadre, son titre en très grand. */}
        {projects.map((p, i) => (
          <div
            key={p.slug}
            ref={(el) => {
              layersRef.current[i + 1] = el;
            }}
            className="absolute inset-0 text-[var(--color-paper)]"
            style={{ opacity: 0, visibility: "hidden" }}
          >
            <Link
              href={`/realisations/${p.slug}`}
              aria-label={`Voir le film ${p.title}`}
              className="absolute inset-0"
            />
            <div className="pointer-events-none absolute bottom-[calc(var(--gutter)*1.1)] left-[var(--gutter)] right-[var(--gutter)]">
              <p className="t-legend mb-3 text-[inherit] md:mb-5">
                <span className="inline-block w-[2.6em]">{num(i)}</span>
                {p.client} · {p.category} · {p.year}
              </p>
              <h2 className="t-giant m-0 max-w-[12ch]">{p.title}</h2>
            </div>
            <p className="t-legend pointer-events-none absolute right-[var(--gutter)] top-[calc(var(--nav-h)+8px)] text-right text-[inherit]">
              {num(i)} <span className="opacity-50">/ {num(projects.length - 1)}</span>
              <br />
              Voir le film →
            </p>
          </div>
        ))}

        {/* Avancement dans la scène. */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px]">
          <div ref={barRef} className="h-full origin-left bg-[var(--color-terra)]" style={{ transform: "scaleX(0)" }} />
        </div>

        {projects.map((p, i) => (
          <video
            key={p.slug}
            ref={(el) => {
              videosRef.current[i] = el;
            }}
            muted
            loop
            playsInline
            preload="none"
            className="pointer-events-none absolute h-px w-px opacity-0"
            aria-hidden
            tabIndex={-1}
          />
        ))}
      </div>
    </section>
  );
}
