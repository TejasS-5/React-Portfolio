import { useEffect, useRef, useState } from "react";
import { projects, skills, commands } from "./data";

const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const email = "sontakketejas5@gmail.com";
const links = [["About me", "about"], ["Cloud", "cloud"], ["Projects", "projects"], ["Skills", "skills"], ["Contact", "contact"]];

const tilt = {
  onPointerMove: e => {
    if (e.pointerType !== "mouse" || still()) return;
    const el = e.currentTarget, r = el.getBoundingClientRect();
    el.style.transform = `perspective(800px) rotateX(${(0.5 - (e.clientY - r.top) / r.height) * 10}deg) rotateY(${((e.clientX - r.left) / r.width - 0.5) * 10}deg)`;
  },
  onPointerLeave: e => (e.currentTarget.style.transform = "")
};

export function Nav() {
  const [theme, setTheme] = useState(() => { try { return localStorage.getItem("theme") || "light"; } catch { return "light"; } });
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("");
  const dialog = useRef(null);
  const open = () => { if (!dialog.current.open) { setQuery(""); dialog.current.showModal(); } };

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch {}
  }, [theme]);

  useEffect(() => {
    const key = e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); open(); } };
    const spy = new IntersectionObserver(list => list.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-40% 0px -55% 0px" });
    document.querySelectorAll("section[id]").forEach(s => spy.observe(s));
    addEventListener("keydown", key);
    return () => { removeEventListener("keydown", key); spy.disconnect(); };
  }, []);

  const found = links.filter(([n]) => n.toLowerCase().includes(query.toLowerCase()));
  return (
    <header>
      <nav className="wrap">
        <a className="brand" href="#top"><img src="favicon.png" alt="" width="32" height="32" />Tejas Sontakke</a>
        {links.map(([n, id]) => <a key={id} href={`#${id}`} className={active === id ? "active" : ""}>{n.replace(" me", "")}</a>)}
        <button type="button" onClick={open}>Quick jump</button>
        <button type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>{theme === "dark" ? "Day sky" : "Night sky"}</button>
      </nav>
      <dialog id="palette" ref={dialog} aria-label="Quick jump">
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Where do you want to go?" aria-label="Search sections"
          onKeyDown={e => e.key === "Enter" && dialog.current.querySelector("a")?.click()} />
        <div id="results">
          {found.map(([n, id]) => <a key={id} href={`#${id}`} onClick={() => dialog.current.close()}>{n}</a>)}
          {!found.length && <p>No section matches. Try “projects”.</p>}
        </div>
      </dialog>
    </header>
  );
}

export function Logo() {
  return (
    <button type="button" className="avatar" id="logo" aria-label="TVS logo" {...tilt}>
      <img src="logo.webp" alt="" width="384" height="384" />
    </button>
  );
}

export function Terminal() {
  const [text, setText] = useState("$ whoami\nTejas, full-stack developer\nChoose a command below.");
  const timer = useRef();
  useEffect(() => () => clearInterval(timer.current), []);
  const run = cmd => {
    const full = `$ ${cmd}\n${commands[cmd]}`;
    clearInterval(timer.current);
    if (still()) return setText(full);
    let i = 0;
    timer.current = setInterval(() => { setText(full.slice(0, ++i)); if (i >= full.length) clearInterval(timer.current); }, 18);
  };
  return (
    <div className="terminal" {...tilt}>
      <p className="shell">☁ cloud shell</p>
      <pre aria-live="polite">{text}</pre>
      <div className="cmds">{Object.keys(commands).map(c => <button key={c} type="button" onClick={() => run(c)}>{c}</button>)}</div>
    </div>
  );
}

export function Marquee() {
  const all = Object.values(skills).join(", ").split(", ");
  return <div className="marquee" aria-hidden="true"><div>{[...all, ...all].map((t, i) => <span key={i}>{t}</span>)}</div></div>;
}

export function Pipeline() {
  const names = ["Code", "Build", "Test", "Deploy", "Live"];
  const notes = ["A change is pushed to GitHub", "The app is packaged", "Checks run automatically", "It is released to a server", "Users can open it"];
  const [step, setStep] = useState(-1);
  const running = step >= 0 && step < 5;
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setStep(step + 1), still() ? 0 : 800);
    return () => clearTimeout(t);
  }, [step, running]);
  return (
    <div className="pipe">
      <ol id="steps">{names.map((n, i) => <li key={n} className={i < step ? "done" : i === step ? "run" : ""}><b>{n}</b>{notes[i]}</li>)}</ol>
      <button type="button" className="btn" disabled={running} onClick={() => setStep(0)}>Run demo deployment</button>
      <p id="deployNote" role="status">{running ? `Demo running: ${names[step]}` : step === 5 ? "Demo complete: all five stages passed." : "A simulation of how a CI/CD pipeline works."}</p>
    </div>
  );
}

export function Projects() {
  const [filter, setFilter] = useState("All");
  const types = ["All", ...new Set(projects.map(p => p.type))];
  const shown = projects.filter(p => filter === "All" || p.type === filter);
  return (
    <>
    <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
      {types.map(t => <button key={t} type="button" aria-pressed={filter === t} className="chip" onClick={() => setFilter(t)}>{t}</button>)}
    </div>
    <div className="projects">
      {shown.map(p => (
        <article className="project" key={p.name} {...tilt}>
          {p.latest && <span className="latest">Latest</span>}
          <div className="cover" aria-hidden="true"><div className="window" dangerouslySetInnerHTML={{ __html: p.art }} /></div>
          <h3>{p.name}</h3>
          <p>{p.text}</p>
          <ul>{p.stack.split(", ").map(t => <li key={t}>{t}</li>)}</ul>
          {p.url && <a href={p.url} target="_blank" rel="noopener">View code on GitHub</a>}
        </article>
      ))}
    </div>
    </>
  );
}

export function Skills() {
  return (
    <dl className="skills">
      {Object.entries(skills).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v.split(", ").map(t => <span key={t}>{t}</span>)}</dd></div>)}
    </dl>
  );
}

export function Globe() {
  const ref = useRef(null);
  useEffect(() => {
    const globe = ref.current;
    const names = Object.values(skills).join(", ").split(", ");
    let points = names.map((name, i) => {
      const y = 1 - (2 * i + 1) / names.length;
      const r = Math.sqrt(1 - y * y), a = i * 2.39996;
      const el = globe.appendChild(document.createElement("span"));
      el.textContent = name;
      return { el, x: Math.cos(a) * r, y, z: Math.sin(a) * r };
    });
    let vx = 0.002, vy = 0.004, drag = null, visible = false;

    function turn(ax, ay) {
      const R = globe.clientWidth * 0.38;
      points.forEach(p => {
        const x = p.x * Math.cos(ay) + p.z * Math.sin(ay);
        let z = p.z * Math.cos(ay) - p.x * Math.sin(ay);
        const y = p.y * Math.cos(ax) - z * Math.sin(ax);
        z = p.y * Math.sin(ax) + z * Math.cos(ax);
        Object.assign(p, { x, y, z });
        p.el.style.transform = `translate(-50%,-50%) translate(${x * R}px,${y * R}px) scale(${0.75 + (z + 1) * 0.2})`;
        p.el.style.opacity = 0.35 + (z + 1) * 0.325;
        p.el.style.zIndex = Math.round((z + 1) * 10);
      });
    }
    function spin() {
      if (!visible) return;
      if (!drag) turn(vx, vy);
      requestAnimationFrame(spin);
    }
    turn(0, 0);
    const watcher = new IntersectionObserver(([e]) => {
      const was = visible;
      visible = e.isIntersecting;
      if (visible && !was && !still()) spin();
    });
    watcher.observe(globe);

    globe.onpointerdown = e => { drag = [e.clientX, e.clientY]; globe.setPointerCapture(e.pointerId); };
    globe.onpointermove = e => {
      if (!drag) return;
      vy = (e.clientX - drag[0]) * 0.006;
      vx = (drag[1] - e.clientY) * 0.006;
      drag = [e.clientX, e.clientY];
      turn(vx, vy);
    };
    globe.onpointerup = globe.onpointercancel = () => {
      drag = null;
      vx = Math.max(-0.01, Math.min(0.01, vx));
      vy = Math.max(-0.01, Math.min(0.01, vy));
    };
    return () => { visible = false; watcher.disconnect(); globe.replaceChildren(); };
  }, []);
  return <div id="globe" ref={ref} aria-hidden="true" />;
}

export function CopyEmail() {
  const [label, setLabel] = useState("Copy email");
  const copy = async () => {
    try { await navigator.clipboard.writeText(email); setLabel("Email copied"); }
    catch { setLabel("Select the address above to copy"); }
    setTimeout(() => setLabel("Copy email"), 2500);
  };
  return <button type="button" onClick={copy}>{label}</button>;
}

export function Contact() {
  const [note, setNote] = useState("");
  const send = e => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    location.href = `mailto:${email}?subject=${encodeURIComponent(`Portfolio message from ${d.get("name")}`)}&body=${encodeURIComponent(`${d.get("message")}\n\n${d.get("name")} (${d.get("email")})`)}`;
    setNote("Press Send in your email app to deliver the message.");
  };
  return (
    <form onSubmit={send}>
      <label>Your name<input name="name" required /></label>
      <label>Your email<input name="email" type="email" required /></label>
      <label>Message<textarea name="message" rows={5} minLength={10} required /></label>
      <button className="btn">Open email draft</button>
      <p role="status">{note}</p>
    </form>
  );
}

export function Extras() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const scroll = () => setY(scrollY);
    addEventListener("scroll", scroll, { passive: true });
    return () => removeEventListener("scroll", scroll);
  }, []);
  const max = document.documentElement.scrollHeight - innerHeight;
  return (
    <>
      <div id="progress" style={{ transform: `scaleX(${max > 0 ? y / max : 0})` }} />
      <a id="up" href="#top" aria-label="Back to top" className={y > 500 ? "show" : ""}>↑</a>
    </>
  );
}

export function Summary() {
  const dialog = useRef(null);
  const [note, setNote] = useState("");
  const latest = projects.find(p => p.latest);
  const text = `Tejas Vinod Sontakke, full-stack developer, Nagpur\nSkills: ${Object.values(skills).join(", ")}\nLatest project: ${latest.name}\nEmail: ${email}\nGitHub: https://github.com/TejasS-5`;
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setNote("Summary copied"); }
    catch { setNote("Copy failed. Select the text above instead."); }
  };
  const vcard = ["BEGIN:VCARD", "VERSION:3.0", "N:Sontakke;Tejas;Vinod;;", "FN:Tejas Vinod Sontakke", "TITLE:Full-stack developer", `EMAIL:${email}`, "URL:https://github.com/TejasS-5", "END:VCARD"].join("\r\n");
  return (
    <>
      <button type="button" onClick={() => { setNote(""); dialog.current.showModal(); }}>30-second summary</button>
      <dialog ref={dialog} aria-label="30-second summary" className="text-left">
        <pre className="!min-h-0">{text}</pre>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn" onClick={copy}>Copy summary</button>
          <a className="btn" download="Tejas-Sontakke.vcf" href={`data:text/vcard;charset=utf-8,${encodeURIComponent(vcard)}`}>Save contact</a>
          <button type="button" onClick={() => dialog.current.close()}>Close</button>
        </div>
        <p role="status">{note}</p>
      </dialog>
    </>
  );
}

export function Bento() {
  const tile = "rounded-3xl border border-solid border-[var(--line)] bg-[var(--card)] p-6 transition hover:-translate-y-1 hover:shadow-xl";
  return (
    <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div className={`${tile} sm:col-span-2 !bg-[#0b1736] text-white`}><b>Latest build</b><br />Static website on AWS S3 with GitHub Actions and IAM</div>
      <div className={tile}><b>Based in</b><br />Nagpur, India</div>
      <div className={tile}><b>Focus</b><br />Full-stack web and cloud</div>
      <div className={`${tile} sm:col-span-2`}><b>Currently</b><br />Open to new opportunities</div>
    </div>
  );
}
