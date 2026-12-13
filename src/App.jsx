import { useEffect, useState } from "react";
import { AWARD, EDU, EMAIL, FACTS, LINKS, NAV, PHONE, RESUME, STATS, SUMMARY } from "./data.js";
import { Counter, Experience, Icon, Projects, Skills, Strengths, ThemeIcon } from "./components.jsx";

const readTheme = () => { try { return localStorage.getItem("theme"); } catch { return null; } };

function Section({ id, title, children }) {
  return (
    <section id={id}>
      <div className="sec">
        <h2>{title}</h2>
        <div>{children}</div>
      </div>
    </section>
  );
}

export default function App() {
  const [theme, setTheme] = useState(readTheme);
  const [pct, setPct] = useState(0);
  const [active, setActive] = useState("");
  const [toast, setToast] = useState("");

  useEffect(() => {
    const root = document.documentElement;
    if (theme) root.setAttribute("data-theme", theme); else root.removeAttribute("data-theme");
    try { if (theme) localStorage.setItem("theme", theme); } catch { /* storage unavailable */ }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const d = document.documentElement;
      setPct((100 * d.scrollTop) / Math.max(1, d.scrollHeight - d.clientHeight));
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const o = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    NAV.forEach(([id]) => { const el = document.getElementById(id); if (el) o.observe(el); });
    return () => o.disconnect();
  }, []);

  const isDark = theme ? theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  const flipTheme = () => setTheme(isDark ? "light" : "dark");
  const say = (m) => { setToast(m); setTimeout(() => setToast(""), 2000); };
  const copyEmail = () =>
    navigator.clipboard.writeText(EMAIL).then(() => say("Email address copied"), () => say("Copy failed. Select the address and copy it manually."));

  return (
    <>
      <div className="prog" style={{ width: pct + "%" }} />
      <header className="nav">
        <div className="wrap">
          <nav>
            <a className="logo" href="#top">Sakthilakshmi M</a>
            <div className="links">
              {NAV.map(([id, label]) => (
                <a key={id} href={"#" + id} className={(active === id ? "on " : "") + (id !== "contact" ? "hide" : "")}>{label}</a>
              ))}
              <button className="tog" type="button" onClick={flipTheme} aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"} title={isDark ? "Light mode" : "Dark mode"}>
                <ThemeIcon dark={isDark} />
              </button>
            </div>
          </nav>
        </div>
      </header>

      <main className="wrap" id="top">
        <div className="hero">
          <div>
            <h1>Sakthilakshmi M</h1>
            <p className="role">Full Stack Developer</p>
            <p className="lead">{SUMMARY}</p>
            <div className="btns">
              <a className="btn p" href="#contact">Contact me</a>
              {RESUME && <a className="btn" href={RESUME} download>Download resume</a>}
            </div>
          </div>
          <dl className="facts">
            {FACTS.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
          </dl>
        </div>

        <Section id="impact" title="Impact at a glance">
          <div className="stats">
            {STATS.map(([to, suffix, label]) => <Counter key={label} to={to} suffix={suffix} label={label} />)}
          </div>
        </Section>
        <Section id="strengths" title="What I bring"><Strengths /></Section>
        <Section id="experience" title="Professional experience"><Experience /></Section>
        <Section id="projects" title="Projects"><Projects /></Section>
        <Section id="skills" title="Technical skills"><Skills /></Section>

        <Section id="education" title="Education">
          <div className="item">
            <h3>{EDU.school}</h3>
            <p>{EDU.degree}</p>
            <p>{EDU.when} · {EDU.cgpa}</p>
          </div>
        </Section>
        <Section id="recognition" title="Recognition">
          <div className="item">
            <h3>{AWARD.name}</h3>
            <p>{AWARD.text}</p>
          </div>
        </Section>

        <Section id="contact" title="Contact">
          <p className="lead" style={{ marginTop: 0 }}>I welcome opportunities to discuss full stack development roles and collaborations.</p>
          <div className="emailbar">
            <a href={"mailto:" + EMAIL + "?subject=" + encodeURIComponent("Opportunity for Full Stack Developer")}>{EMAIL}</a>
            <button type="button" className="copy" onClick={copyEmail}>Copy</button>
          </div>
          <div className="btns">
            <a className="btn" href={"tel:" + PHONE.replace(/\s/g, "")}>{PHONE}</a>
          </div>
          <div className="btns" style={{ marginTop: 14 }}>
            {Object.entries(LINKS).map(([name, url]) => (
              <a key={name} className="btn icon" href={url} target="_blank" rel="noreferrer"><Icon name={name} />{name}</a>
            ))}
          </div>
        </Section>
      </main>
      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  );
}
