import { useEffect, useRef, useState } from "react";
import { JOBS, PRIMARY, PROJECTS, SKILLS, STRENGTHS } from "./data.js";

const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Counter({ to, suffix, label }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    let raf;
    const run = () => {
      if (reduceMotion()) { setN(to); return; }
      let start = null;
      const tick = (ts) => {
        start = start ?? ts;
        const p = Math.min((ts - start) / 1100, 1);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const o = new IntersectionObserver((e) => {
      if (e[0].isIntersecting) { run(); o.disconnect(); }
    }, { threshold: 0.4 });
    o.observe(ref.current);
    return () => { o.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return (
    <div className="stat" ref={ref}>
      <b>{n}{suffix}</b>
      <span>{label}</span>
    </div>
  );
}

export function Experience() {
  const [id, setId] = useState(JOBS[0].id);
  return (
    <div>
      <div className="tabs" role="tablist">
        {JOBS.map((j) => (
          <button key={j.id} role="tab" className="tab" aria-selected={j.id === id} onClick={() => setId(j.id)}>
            {j.tab}
          </button>
        ))}
      </div>
      {JOBS.map((j) => (
        <div className={"pane" + (j.id === id ? "" : " off")} role="tabpanel" key={j.id}>
          <h3>{j.role}</h3>
          <p className="when">{j.when}</p>
          <ul>{j.pts.map((p, i) => <li key={i}>{p}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}

export function Projects() {
  const [open, setOpen] = useState(-1);
  return (
    <div>
      <div className="cards">
        {PROJECTS.map((p, i) => (
          <button key={p.name} className="card" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            <h3>{p.name}</h3>
            <p>{p.desc}</p>
            <div className="tags">{p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
            <p className={"more" + (open === i ? "" : " off")} style={{ marginTop: 14, marginBottom: 0 }}>{p.more}</p>
            <div className="hint" style={{ marginTop: 12 }}>{open === i ? "Show less" : "Show details"}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <div>
      <p className="note">Highlighted skills form my core professional stack.</p>
      <div className="skillgrid">
        {Object.entries(SKILLS).map(([k, v]) => (
          <div className="skillcard" key={k}>
            <h3>{k}<span>{v.length}</span></h3>
            <div className="chips">
              {v.map((s) => <span key={s} className={"chip" + (PRIMARY.includes(s) ? " hl" : "")}>{s}</span>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Icon({ name }) {
  const p = { width: 18, height: 18, viewBox: "0 0 16 16", "aria-hidden": true, focusable: false };
  if (name === "GitHub") return <svg {...p} fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" /></svg>;
  if (name === "LinkedIn") return <svg {...p} fill="currentColor"><path fillRule="evenodd" d="M2 1h12a1 1 0 011 1v12a1 1 0 01-1 1H2a1 1 0 01-1-1V2a1 1 0 011-1zM4.6 3.7a1.1 1.1 0 100 2.2 1.1 1.1 0 000-2.2zM3.6 6.6h2V12h-2zM7.4 6.6h1.9v.8c.3-.5 1-1 2-1 2 0 2.4 1.3 2.4 3V12h-2V9.7c0-.7 0-1.5-1-1.5s-1.3.7-1.3 1.5V12h-2z" /></svg>;
  return <svg {...p} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 2.5L3 8.5l6 6" /><path d="M8.5 11.5H14" /></svg>;
}

export function Strengths() {
  return (
    <div className="grid3">
      {STRENGTHS.map(([title, text]) => (
        <div className="item" key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}

export function ThemeIcon({ dark }) {
  const p = { width: 18, height: 18, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: false };
  return dark ? (
    <svg {...p}><circle cx="8" cy="8" r="3" /><path d="M8 1v1.5M8 13.5V15M1 8h1.5M13.5 8H15M3 3l1 1M12 12l1 1M3 13l1-1M12 4l1-1" /></svg>
  ) : (
    <svg {...p}><path d="M13.5 9.5A6 6 0 116.5 2.5a5 5 0 007 7z" /></svg>
  );
}
