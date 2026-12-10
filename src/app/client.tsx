"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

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

const APPS = [
  { name: "Restro Sanjal", color: "#ef4444", title: "Live orders", sub: "Restaurant management", screen: "Orders", rows: ["Order #12 · Table 4", "Order #13 · Table 7", "Order #14 · Takeaway"], cta: "Send to kitchen" },
  { name: "Doctor Booking", color: "#3b82f6", title: "Book a doctor", sub: "Pick a time", screen: "Booking", cta: "Book visit" },
  { name: "Dental Clinic", color: "#14b8a6", title: "Dental check-up", sub: "Pick a time", screen: "Booking", cta: "Book check-up" },
];
const SLOTS = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30"];
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Types `text` out one character at a time; remount (via key) to restart. */
function Typing({ text }: { text: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const step = reduced() ? text.length : 1;
    const t = setInterval(() => setN((v) => Math.min(v + step, text.length)), 28);
    return () => clearInterval(t);
  }, [text]);
  return <pre>{text.slice(0, n)}<span className="cursor" /></pre>;
}

/** Hero visual: editor + phone + browser showing the work. Tilts with the cursor,
 *  auto-cycles the mobile apps until the visitor picks one. */
export function Showcase() {
  const [idx, setIdx] = useState(0);
  const [auto, setAuto] = useState(true);
  const [slot, setSlot] = useState(2);
  const ref = useRef<HTMLDivElement>(null);
  const app = APPS[idx];
  const code = `const app = createApp({\n  name: "${app.name}",\n  platform: ["ios", "android"],\n});\n\napp.screen("${app.screen}");\napp.ship();`;

  useEffect(() => {
    if (!auto || reduced()) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % APPS.length), 5000);
    return () => clearInterval(t);
  }, [auto]);

  useEffect(() => {
    if (reduced()) return;
    const move = (e: PointerEvent) => {
      ref.current?.style.setProperty("--ry", `${(e.clientX / innerWidth - 0.5) * 16}deg`);
      ref.current?.style.setProperty("--rx", `${(0.5 - e.clientY / innerHeight) * 12}deg`);
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, []);

  const pick = (i: number) => { setIdx(i); setAuto(false); };

  return (
    <div className="showcase">
      <div className="sc-inner" ref={ref}>
        <div className="win editor" aria-hidden="true">
          <div className="bar"><i /><i /><i /><span>App.tsx</span></div>
          <Typing key={code} text={code} />
        </div>
        <div className="win browser" aria-hidden="true">
          <div className="bar"><i /><i /><i /><span>lacasadecor.com</span></div>
          <div className="site">
            <div className="site-nav"><b>La Casa</b><span>Shop · Rooms · About</span></div>
            <div className="site-hero"><p>Spaces that<br />feel like home</p></div>
            <div className="tiles"><span /><span /><span /></div>
          </div>
        </div>
        <div className="sc-phone" style={{ "--c": app.color } as CSSProperties}>
          <div className="notch" />
          <div className="ph-screen">
            <p className="ph-app">{app.name}</p>
            <p className="ph-title">{app.title}</p>
            <p className="ph-sub">{app.sub}</p>
            {app.rows ? (
              <ul className="orders">{app.rows.map((r) => <li key={r}>{r}<span /></li>)}</ul>
            ) : (
              <div className="slots">
                {SLOTS.map((s, i) => (
                  <button key={s} aria-pressed={i === slot} onClick={() => { setSlot(i); setAuto(false); }}>{s}</button>
                ))}
              </div>
            )}
            <span className="ph-cta">{app.cta}</span>
          </div>
        </div>
      </div>
      <div className="switch" role="tablist" aria-label="Mobile apps">
        {APPS.map((a, i) => (
          <button key={a.name} role="tab" aria-selected={i === idx} onClick={() => pick(i)}>{a.name}</button>
        ))}
      </div>
    </div>
  );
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
