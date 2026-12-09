import { Nav, Reveal, ParticleGlobe } from "./client";

const EMAIL = "ansarifarhan2316@gmail.com";

const PROJECTS = [
  { size: "span4 tall", art: "a1", tags: ["Mobile App", "Restaurant"], title: "Restro", sub: "Sanjal", desc: "A restaurant management mobile app for running orders, tables and the menu from one place." },
  { size: "span2", art: "a2", tags: ["Mobile App", "Healthcare"], title: "Doctor", sub: "Appointments", desc: "A mobile app that lets patients find a doctor and book a visit." },
  { size: "span2", art: "a3", tags: ["Interior", "Web"], title: "La Casa", sub: "Decor", desc: "A website for a home decor brand, built to show off its spaces and pieces." },
  { size: "span3", art: "a4", tags: ["Mobile App", "Healthcare"], title: "Dental Clinic", sub: "Appointments", desc: "A mobile app for a dental clinic, so patients can book their next check-up." },
];

const STEPS = [
  ["Listen", "One call to understand the goal, the audience and what \"done\" looks like."],
  ["Design", "Direction first, then screens. You see real layouts within the first week."],
  ["Build", "Production code in React or Next.js, accessible and quick to load."],
  ["Launch", "Deploy, measure, polish. I stay on for the tweaks that matter after go-live."],
];

const MARQUEE = ["Mobile Apps", "Web Apps", "UX/UI", "Front-end", "Interfaces"];

const Play = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4l14 8-14 8z" fill="#fff" /></svg>
);

export default function Home() {
  return (
    <>
      <header className="hero">
        <ParticleGlobe />
        <div className="hero-inner wrap">
          <Nav />

          <div className="meta" id="top">
            <div>
              <h2>FARHAN<span className="px">ANSARI</span></h2>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,.5)", marginTop: 12 }}>*</div>
              <p className="blurb px">Designer who writes code.<br />Developer who sweats<br />the kerning. One person,<br />no hand-offs lost.</p>
            </div>
            <div className="r-sm">
              <h2>DESIGN &amp;<span className="px">ENGINEERING</span></h2>
            </div>
            <div>
              <p className="label px">What I Do</p>
              <p className="body">I design and build websites and mobile apps that people remember after they close the tab.</p>
            </div>
            <div className="r-sm">
              <p className="label px">Services</p>
              <ul>
                <li>UX/UI Design</li>
                <li>Web Development (React/Next.js)</li>
                <li>Mobile App Development</li>
              </ul>
            </div>
          </div>

          <div className="bottom">
            <div className="row-a">
              <h1 className="hero-title">
                I turn the<br /><span className="px">ordinary</span> into<br />brand &amp; digital<br /><span className="px">moments</span>
              </h1>
              <div className="side">
                <a className="btn" href="#work"><Play />SEE SELECTED WORK</a>
                <div className="chips" aria-label="Tools">
                  <div className="chip"><b>Figma</b><span>design</span></div>
                  <div className="chip"><b>React</b><span>build</span></div>
                  <div className="chip"><b>Next.js</b><span>ship</span></div>
                </div>
              </div>
            </div>
            <div className="row-b">
              <p>Open to freelance, contract or full-time. <a className="accent" href="#contact">Schedule a call</a></p>
              <p>Move your cursor &bull; Click the globe</p>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="s wrap" id="work">
          <div className="s-head reveal">
            <h2>Selected<br /><span className="px">work</span></h2>
            <p className="muted">2023 — 2026</p>
          </div>
          <div className="bento">
            {PROJECTS.map((p) => (
              <a key={p.title} className={`card ${p.size} reveal`} href="#contact">
                <div className={`art ${p.art}`} />
                <svg className="arrow" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 17 17 7M8 7h9v9" fill="none" stroke="#fff" strokeWidth="1.5" />
                </svg>
                <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
                <div>
                  <h3>{p.title}{p.sub && <><br /><span className="px">{p.sub}</span></>}</h3>
                  <p>{p.desc}</p>
                </div>
              </a>
            ))}
            <div className="card span3 reveal">
              <div className="art a5" />
              <p className="label px" style={{ margin: 0 }}>By the numbers</p>
              <div style={{ display: "flex", gap: 40, flexWrap: "wrap" }}>
                <div><div className="big-num px">2+</div><p>years designing &amp; building</p></div>
                <div><div className="big-num px">1</div><p>person, idea to launch</p></div>
              </div>
            </div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="track">
            {[...MARQUEE, ...MARQUEE].map((w, i) => (
              <span key={i} style={{ display: "contents" }}><span>{w}</span><span className="px">✦</span></span>
            ))}
          </div>
        </div>

        <section className="s wrap" id="about">
          <div className="s-head reveal">
            <h2>About<br /><span className="px">me</span></h2>
            <p className="muted" id="process">How I work</p>
          </div>
          <div className="about">
            <div className="reveal">
              <p className="lead">I sit in the gap between design and engineering. That means the thing you approve in Figma is the thing that ships: same spacing, same motion, same feel, and fast on a phone.</p>
              <p className="muted" style={{ marginTop: 24, maxWidth: 480 }}>I work with founders, studios and small teams who care about detail. Short feedback loops, real prototypes early, and no 80-page decks.</p>
            </div>
            <ol className="steps reveal">
              {STEPS.map(([h, d], i) => (
                <li key={h}><span className="px">0{i + 1}</span><div><h3>{h}</h3><p>{d}</p></div></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="contact wrap" id="contact">
          <p className="label px reveal">Have a project?</p>
          <h2 className="reveal">Let&apos;s make<br />something <span className="px">unforgettable</span></h2>
          <div className="row reveal">
            <a className="btn" href={`mailto:${EMAIL}`}><Play />{EMAIL}</a>
            <div className="socials">
              <a href="https://github.com/Farhanansari23" target="_blank" rel="noopener noreferrer">GITHUB</a>
              <a href="https://www.linkedin.com/in/farhanansari16/" target="_blank" rel="noopener noreferrer">LINKEDIN</a>
            </div>
          </div>
          <footer className="site-footer">
            <span>&copy; 2026 Farhan Ansari</span>
            <a href="#top">Back to top &uarr;</a>
          </footer>
        </section>
      </main>
      <Reveal />
    </>
  );
}
