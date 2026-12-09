"use client";

import { useEffect, useRef, useState } from "react";

const LINKS = ["work", "about", "process", "contact"];
const label = (id: string) => (id === "contact" ? "TALK" : id.toUpperCase());

export function Logo() {
  return (
    <svg width="28" height="28" viewBox="0 0 256 256" aria-hidden="true">
      <path d="M0 0h112v112H56v32h56v112H0V144h56v-32H0zM144 0h112v256H144V144h56v-32h-56z" fill="#fff" />
    </svg>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <nav className="top" aria-label="Main">
        <a href="#top" aria-label="Farhan Ansari, home"><Logo /></a>
        <div className="links">
          {LINKS.map((id) => <a key={id} href={`#${id}`}>{label(id)}</a>)}
        </div>
        <button className="icon-btn burger" aria-label="Open menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(true)}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>
      </nav>

      <div className={`menu${open ? " open" : ""}`} id="menu" aria-hidden={!open} inert={!open}>
        <div className="menu-head">
          <Logo />
          <button className="icon-btn" aria-label="Close menu" onClick={() => setOpen(false)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>
        <nav aria-label="Mobile">
          {LINKS.map((id, i) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)} style={{ transitionDelay: open ? `${100 + i * 60}ms` : "0ms" }}>
              {label(id)}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}

/** Hero visual: an interactive particle globe. Tilts toward the cursor, dots near it glow
 *  and push away, a click sends a shockwave, and scrolling spins and scatters it. */
export function ParticleGlobe() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const N = 1100;
    // Fibonacci sphere: evenly spread points; 4th value is a per-dot scatter amount
    const pts = Array.from({ length: N }, (_, i) => {
      const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), t = i * 2.39996;
      return [Math.cos(t) * r, y, Math.sin(t) * r, Math.random()];
    });
    let w = 0, h = 0, yaw = 0, pitch = 0, tYaw = 0, tPitch = 0;
    let mx = -1e4, my = -1e4, px = 0, py = 0, pulse = -1, raf = 0;
    const t0 = performance.now();

    const resize = () => {
      const dpr = Math.min(devicePixelRatio, 2);
      w = c.clientWidth; h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) draw(t0);
    };
    const move = (e: PointerEvent) => {
      mx = e.clientX; my = e.clientY + scrollY; // canvas sits at the top of the page
      tYaw = (e.clientX / innerWidth - 0.5) * 1.2;
      tPitch = (e.clientY / innerHeight - 0.5) * 0.8;
    };
    const down = (e: PointerEvent) => {
      if (e.clientY + scrollY < h) { pulse = performance.now(); px = e.clientX; py = e.clientY + scrollY; }
    };

    function draw(now: number) {
      if (!reduce) raf = requestAnimationFrame(draw);
      if (scrollY > h) return; // hero is off screen
      const p = Math.min(Math.max(scrollY / innerHeight, 0), 1);
      yaw += (tYaw - yaw) * 0.05; pitch += (tPitch - pitch) * 0.05;
      const a = yaw + (reduce ? 0 : (now - t0) / 1000 * 0.15) + p * 2;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(pitch), sb = Math.sin(pitch);
      const cx = w >= 1024 ? w * 0.62 : w / 2, cy = h * 0.55;
      const R = Math.min(w, h) * 0.34 * (1 + p * 0.5);
      const wave = pulse >= 0 ? (now - pulse) * 0.9 : -1;
      if (wave > 1600) pulse = -1;

      ctx.clearRect(0, 0, w, h);
      for (const [x, y, z, rnd] of pts) {
        const x1 = x * ca - z * sa, z1 = x * sa + z * ca;
        const y1 = y * cb - z1 * sb, z2 = y * sb + z1 * cb;
        const s = R * (1 + p * rnd * 0.9), f = (z2 + 1) / 2; // f: 0 = back, 1 = front
        let sx = cx + x1 * s, sy = cy + y1 * s, hot = 0;
        const dx = sx - mx, dy = sy - my, d = Math.hypot(dx, dy);
        if (d < 140 && d > 0) { hot = 1 - d / 140; sx += (dx / d) * hot * 28; sy += (dy / d) * hot * 28; }
        if (wave >= 0) hot = Math.max(hot, 1 - Math.abs(Math.hypot(sx - px, sy - py) - wave) / 40);
        const size = 0.8 + f * 1.8 + hot * 2.2, alpha = 0.12 + f * 0.78;
        const g = (68 + (1 - hot) * 187) | 0;
        ctx.fillStyle = hot > 0.05 ? `rgba(239,${g},${g},${alpha})` : `rgba(255,255,255,${alpha})`;
        ctx.fillRect(sx - size / 2, sy - size / 2, size, size);
      }
    }

    resize();
    addEventListener("resize", resize);
    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerdown", down);
    if (!reduce) raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", down);
    };
  }, []);

  return <canvas ref={ref} className="stage" aria-hidden="true" />;
}

/** Adds `.in` to every `.reveal` element as it scrolls into view. */
export function Reveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      }),
      { threshold: 0.15 },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
