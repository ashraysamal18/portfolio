/**
 * ============================================================
 * ASHRAY SAMAL — PORTFOLIO (React Version)
 * App.jsx
 *
 * Usage:
 *   npm create vite@latest my-portfolio -- --template react
 *   Replace src/App.jsx with this file
 *   npm install && npm run dev
 * ============================================================
 */

import { useState, useEffect, useRef, useCallback } from "react";

/* ── Data ────────────────────────────────────────────────────── */
const NAV_LINKS = ["About", "Skills", "Projects", "Contact"];

const MARQUEE_ITEMS = [
  "React.js","·","Next.js","·","TypeScript","·","Node.js","·",
  "MongoDB","·","UI Design","·","REST APIs","·","Tailwind CSS","·",
  "GraphQL","·","Docker","·","Open to work","·",
];

const STATS = [
  { num: "3+", label: "Years Experience" },
  { num: "20+", label: "Projects Built" },
  { num: "10+", label: "Happy Clients" },
  { num: "5★", label: "Average Rating" },
];

const SKILL_GROUPS = [
  { name: "Frontend", items: ["React.js","Next.js","TypeScript","JavaScript ES6+","HTML5","CSS3 / SASS","Tailwind CSS","Redux / Zustand","Framer Motion"] },
  { name: "Backend",  items: ["Node.js","Express.js","REST APIs","GraphQL","MongoDB","PostgreSQL","Prisma ORM","Socket.io"] },
  { name: "Tools & DevOps", items: ["Git & GitHub","Figma","VS Code","Docker","Vite","Webpack","Vercel","AWS (S3, EC2)"] },
  { name: "Soft Skills", items: ["Problem Solving","Agile / Scrum","Code Review","Technical Writing","Mentoring","UI/UX Thinking"] },
];

const SKILL_BARS = [
  { label: "React / Next.js", pct: 92 },
  { label: "Node.js / Express", pct: 85 },
  { label: "TypeScript", pct: 80 },
  { label: "Databases (SQL/NoSQL)", pct: 75 },
  { label: "UI / UX Design", pct: 70 },
];

const PROJECTS = [
  {
    num: "01", year: "2024", featured: true,
    title: "DevFlow Dashboard",
    desc: "A real-time developer productivity dashboard with GitHub analytics, task tracking, sprint planning, and team insights powered by WebSockets.",
    tags: ["React","D3.js","Node.js","WebSockets","MongoDB"],
  },
  {
    num: "02", year: "2024",
    title: "ShopSphere",
    desc: "Full-stack e-commerce platform with cart management, Stripe payments, product search, and an admin panel with analytics.",
    tags: ["Next.js","Stripe","PostgreSQL","Prisma"],
  },
  {
    num: "03", year: "2023",
    title: "NoteSync",
    desc: "Collaborative note-taking app with real-time sync, rich-text editor, tagging system, and offline-first architecture using IndexedDB.",
    tags: ["React","Firebase","Tiptap","IndexedDB"],
  },
  {
    num: "04", year: "2023",
    title: "ChatPulse",
    desc: "Real-time chat application with rooms, direct messaging, file sharing, read receipts, and user presence indicators.",
    tags: ["React","Socket.io","Express","Redis"],
  },
];

const CONTACT_LINKS = [
  { icon: "✉", label: "Email",    val: "ashray.samal@email.com",       href: "mailto:ashray.samal@email.com" },
  { icon: "in",label: "LinkedIn", val: "linkedin.com/in/ashraysamal",  href: "#" },
  { icon: "⌁", label: "GitHub",   val: "github.com/ashraysamal",       href: "#" },
  { icon: "@", label: "Twitter",  val: "@ashraysamal",                 href: "#" },
];

/* ── CSS-in-JS (injected once) ──────────────────────────────── */
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@300;400&family=Bricolage+Grotesque:opsz,wght@12..96,300;12..96,400;12..96,500&display=swap');

  :root{
    --bg:#080808;--surf:#0f0f0f;--surf2:#141414;--brd:#1c1c1c;--brd2:#252525;
    --acc:#e8ff47;--acc2:#47c8ff;--txt:#eeebe4;--txt2:#888;--txt3:#444;
    --fd:'Syne',sans-serif;--fb:'Bricolage Grotesque',sans-serif;--fm:'DM Mono',monospace;
    --tr:0.3s cubic-bezier(0.25,0.8,0.25,1);
  }
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
  html{scroll-behavior:smooth}
  body{background:var(--bg);color:var(--txt);font-family:var(--fb);font-weight:300;line-height:1.6;overflow-x:hidden;cursor:none}
  a{color:inherit;text-decoration:none}
  strong{font-weight:500;color:var(--txt)}

  /* Cursor */
  .R-cursor{width:10px;height:10px;background:var(--acc);border-radius:50%;position:fixed;z-index:9999;pointer-events:none;transform:translate(-50%,-50%);mix-blend-mode:difference;transition:width .18s,height .18s}
  .R-cursor.h{width:5px;height:5px}
  .R-ring{width:38px;height:38px;border:1px solid rgba(232,255,71,.35);border-radius:50%;position:fixed;z-index:9998;pointer-events:none;transform:translate(-50%,-50%);transition:all .45s cubic-bezier(.23,1,.32,1)}
  .R-ring.h{width:52px;height:52px;border-color:var(--acc)}

  /* Nav */
  .R-nav{position:fixed;top:0;left:0;right:0;z-index:500;display:flex;align-items:center;justify-content:space-between;padding:1.2rem 3rem;transition:background var(--tr),border-color var(--tr),backdrop-filter var(--tr);border-bottom:1px solid transparent}
  .R-nav.sc{background:rgba(8,8,8,.82);backdrop-filter:blur(18px);border-color:var(--brd)}
  .R-logo{font-family:var(--fd);font-weight:800;font-size:1.15rem;letter-spacing:-.02em}
  .R-logo span{color:var(--acc)}
  .R-navlinks{display:flex;gap:2.2rem}
  .R-navlinks a{font-family:var(--fm);font-size:.68rem;letter-spacing:.18em;text-transform:uppercase;color:var(--txt2);transition:color var(--tr);cursor:none}
  .R-navlinks a:hover,.R-navlinks a.active{color:var(--acc)}

  /* Buttons */
  .R-btn{display:inline-block;font-family:var(--fm);font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;padding:.85rem 2rem;transition:all var(--tr);cursor:none;border:none;white-space:nowrap}
  .R-btn-p{background:var(--acc);color:#080808}
  .R-btn-p:hover{transform:translateY(-3px);box-shadow:0 12px 36px rgba(232,255,71,.28)}
  .R-btn-o{border:1px solid var(--brd2);color:var(--txt);background:transparent}
  .R-btn-o:hover{border-color:var(--acc);color:var(--acc)}
  .R-btn-g{color:var(--txt2);border:1px solid transparent;padding-left:0;padding-right:0}
  .R-btn-g:hover{color:var(--acc)}
  .R-btn-full{width:100%;text-align:center}

  /* Hero */
  .R-hero{min-height:100vh;display:flex;align-items:flex-end;padding:0 3rem 5.5rem;position:relative;overflow:hidden}
  .R-hero-grid{position:absolute;inset:0;background-image:linear-gradient(rgba(232,255,71,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(232,255,71,.035) 1px,transparent 1px);background-size:56px 56px;mask-image:radial-gradient(ellipse 85% 65% at 40% 55%,black 15%,transparent 100%)}
  .R-hero-content{position:relative;z-index:2;max-width:820px}
  .R-hero-tag{display:flex;align-items:center;gap:.6rem;font-family:var(--fm);font-size:.7rem;letter-spacing:.2em;text-transform:uppercase;color:var(--acc);margin-bottom:1.5rem}
  .R-tag-dot{width:8px;height:8px;border-radius:50%;background:var(--acc);animation:pulse 2s ease-in-out infinite}
  .R-hero-name{font-family:var(--fd);font-weight:800;font-size:clamp(3.8rem,10vw,8.5rem);line-height:.9;letter-spacing:-.05em}
  .R-hero-name em{color:var(--acc);font-style:italic;display:block}
  .R-hero-sub{margin-top:2rem;font-size:1.1rem;color:var(--txt2);font-weight:300;max-width:520px;line-height:1.75}
  .R-hero-cta{margin-top:2.8rem;display:flex;gap:1rem;flex-wrap:wrap}
  .R-badges{position:absolute;right:3rem;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:.8rem;z-index:2}
  .R-badge{font-family:var(--fm);font-size:.65rem;letter-spacing:.12em;text-transform:uppercase;color:var(--txt2);border:1px solid var(--brd);background:rgba(15,15,15,.8);padding:.5rem 1rem;backdrop-filter:blur(8px);animation:float 4s ease-in-out infinite}

  /* Marquee */
  .R-marquee{overflow:hidden;padding:1rem 0;border-top:1px solid var(--brd);border-bottom:1px solid var(--brd);background:var(--surf)}
  .R-marquee-track{display:flex;gap:2.5rem;width:max-content;animation:marquee 24s linear infinite}
  .R-m-item{font-family:var(--fm);font-size:.65rem;letter-spacing:.2em;text-transform:uppercase;color:var(--txt3);white-space:nowrap}
  .R-m-dot{color:var(--acc)}

  /* Sections */
  .R-section{padding:8rem 3rem;max-width:1200px;margin:0 auto}
  .R-eyebrow{display:block;font-family:var(--fm);font-size:.65rem;letter-spacing:.28em;text-transform:uppercase;color:var(--acc);margin-bottom:.85rem}
  .R-heading{font-family:var(--fd);font-weight:800;font-size:clamp(2.2rem,4.5vw,3.8rem);letter-spacing:-.04em;line-height:1;margin-bottom:4.5rem}
  .R-heading em{color:var(--acc);font-style:italic}
  .R-about-wrap{background:var(--surf);padding:8rem 3rem}
  .R-about-grid{display:grid;grid-template-columns:1fr 1fr;gap:5rem;align-items:start;max-width:1200px;margin:0 auto}
  .R-about-text p{font-size:1.02rem;color:#999;line-height:1.85;margin-bottom:1.2rem}
  .R-about-links{display:flex;gap:1rem;flex-wrap:wrap;margin-top:2rem}
  .R-stats{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:var(--brd);border:1px solid var(--brd)}
  .R-stat{background:var(--surf2);padding:2rem 1.8rem;transition:background var(--tr)}
  .R-stat:hover{background:var(--surf)}
  .R-stat-n{font-family:var(--fd);font-weight:800;font-size:3.2rem;letter-spacing:-.05em;color:var(--acc);line-height:1}
  .R-stat-l{font-family:var(--fm);font-size:.62rem;letter-spacing:.15em;text-transform:uppercase;color:var(--txt2);margin-top:.4rem}
  .R-quote{margin-top:1px;background:var(--surf2);border:1px solid var(--brd);border-top:none;padding:1.5rem 1.8rem}
  .R-quote blockquote{font-family:var(--fd);font-size:1rem;font-style:italic;color:var(--txt2)}

  /* Skills */
  .R-skills-wrap{background:var(--surf);padding:8rem 3rem}
  .R-skills-inner{max-width:1200px;margin:0 auto}
  .R-sg-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:1px;background:var(--brd);border:1px solid var(--brd);margin-bottom:4rem}
  .R-sg{background:var(--surf);padding:2.2rem;transition:background var(--tr)}
  .R-sg:hover{background:var(--surf2)}
  .R-sg-hdr{display:flex;align-items:center;gap:.7rem;margin-bottom:1.4rem}
  .R-sg-icon{color:var(--acc);font-size:.6rem}
  .R-sg-name{font-family:var(--fm);font-size:.65rem;letter-spacing:.22em;text-transform:uppercase;color:var(--acc)}
  .R-tags{display:flex;flex-wrap:wrap;gap:.5rem}
  .R-tag{border:1px solid var(--brd2);padding:.32rem .75rem;font-family:var(--fm);font-size:.7rem;color:var(--txt2);letter-spacing:.04em;transition:border-color var(--tr),color var(--tr);cursor:none}
  .R-tag:hover{border-color:var(--acc);color:var(--acc)}
  .R-bars{display:flex;flex-direction:column;gap:1.5rem}
  .R-bar-lbl{display:flex;justify-content:space-between;font-family:var(--fm);font-size:.7rem;letter-spacing:.08em;color:var(--txt2);margin-bottom:.5rem}
  .R-bar-pct{color:var(--acc)}
  .R-bar-track{height:3px;background:var(--brd2);border-radius:999px;overflow:hidden}
  .R-bar-fill{height:100%;background:linear-gradient(90deg,var(--acc),var(--acc2));border-radius:999px;width:0%;transition:width 1.2s cubic-bezier(.23,1,.32,1)}

  /* Projects */
  .R-proj-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:1px;background:var(--brd);border:1px solid var(--brd)}
  .R-proj{background:var(--bg);position:relative;overflow:hidden;transition:background var(--tr);cursor:none}
  .R-proj:hover{background:var(--surf)}
  .R-proj-feat{grid-column:span 2}
  .R-proj-inner{padding:3rem;position:relative;z-index:2}
  .R-proj-meta{display:flex;justify-content:space-between;margin-bottom:1.5rem}
  .R-proj-num,.R-proj-yr{font-family:var(--fm);font-size:.65rem;color:var(--txt3);letter-spacing:.1em}
  .R-proj-title{font-family:var(--fd);font-weight:700;font-size:1.7rem;letter-spacing:-.03em;color:var(--txt);margin-bottom:.8rem;transition:color var(--tr);line-height:1.1}
  .R-proj:hover .R-proj-title{color:var(--acc)}
  .R-proj-desc{font-size:.95rem;color:var(--txt2);line-height:1.65;margin-bottom:1.5rem}
  .R-proj-tags{display:flex;flex-wrap:wrap;gap:.45rem;margin-bottom:2rem}
  .R-proj-tag{font-family:var(--fm);font-size:.6rem;letter-spacing:.12em;text-transform:uppercase;color:var(--acc2);border:1px solid rgba(71,200,255,.22);padding:.2rem .6rem}
  .R-proj-footer{display:flex;gap:1.5rem;align-items:center}
  .R-proj-link{font-family:var(--fm);font-size:.7rem;letter-spacing:.1em;color:var(--acc);transition:opacity var(--tr);cursor:none}
  .R-proj-link:hover{opacity:.7}
  .R-proj-gh{color:var(--txt2)}
  .R-proj-glow{position:absolute;inset:0;z-index:1;background:radial-gradient(ellipse 60% 40% at 50% 100%,rgba(232,255,71,.04),transparent);opacity:0;transition:opacity .4s;pointer-events:none}
  .R-proj:hover .R-proj-glow{opacity:1}

  /* Contact */
  .R-contact-wrap{background:var(--surf);padding:8rem 3rem}
  .R-contact-inner{max-width:1200px;margin:0 auto}
  .R-contact-heading{font-family:var(--fd);font-weight:800;font-size:clamp(2.5rem,6vw,5.5rem);letter-spacing:-.05em;line-height:.95;margin-bottom:1.5rem}
  .R-acc-text{color:var(--acc);font-style:italic}
  .R-contact-sub{font-size:1rem;color:var(--txt2);line-height:1.75;margin-bottom:4rem;max-width:520px}
  .R-contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:start}
  .R-clinks{display:flex;flex-direction:column;gap:1px;background:var(--brd);border:1px solid var(--brd)}
  .R-ci{background:var(--bg);padding:1.4rem 1.8rem;display:flex;align-items:center;gap:1.2rem;transition:background var(--tr);cursor:none}
  .R-ci:hover{background:var(--surf2)}
  .R-ci-icon{width:36px;height:36px;border:1px solid var(--brd2);display:flex;align-items:center;justify-content:center;font-size:.85rem;color:var(--acc);flex-shrink:0}
  .R-ci-lbl{font-family:var(--fm);font-size:.6rem;letter-spacing:.18em;text-transform:uppercase;color:var(--txt3);margin-bottom:.2rem}
  .R-ci-val{font-size:.88rem;color:var(--txt)}
  .R-ci-arr{margin-left:auto;color:var(--txt3);font-size:1rem;transition:color var(--tr),transform var(--tr)}
  .R-ci:hover .R-ci-arr{color:var(--acc);transform:translate(3px,-3px)}
  .R-form{display:flex;flex-direction:column;gap:1.2rem}
  .R-fg{display:flex;flex-direction:column;gap:.45rem}
  .R-fg label{font-family:var(--fm);font-size:.65rem;letter-spacing:.18em;text-transform:uppercase;color:var(--txt2)}
  .R-fg input,.R-fg textarea{background:var(--surf2);border:1px solid var(--brd2);color:var(--txt);font-family:var(--fb);font-size:.95rem;font-weight:300;padding:.85rem 1rem;outline:none;resize:vertical;transition:border-color var(--tr);cursor:none}
  .R-fg input::placeholder,.R-fg textarea::placeholder{color:var(--txt3)}
  .R-fg input:focus,.R-fg textarea:focus{border-color:var(--acc)}
  .R-form-ok{display:none;font-family:var(--fm);font-size:.75rem;letter-spacing:.1em;color:var(--acc);text-align:center;padding:.8rem;border:1px solid rgba(232,255,71,.3);background:rgba(232,255,71,.05)}
  .R-form-ok.show{display:block}

  /* Footer */
  .R-footer{border-top:1px solid var(--brd);padding:2rem 3rem}
  .R-footer-inner{max-width:1200px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:1rem}
  .R-footer-logo{font-family:var(--fd);font-weight:800;font-size:1.1rem;letter-spacing:-.02em}
  .R-footer-logo span{color:var(--acc)}
  .R-footer-txt{font-family:var(--fm);font-size:.65rem;letter-spacing:.12em;color:var(--txt2);display:flex;align-items:center;gap:.5rem}
  .R-live{width:7px;height:7px;background:var(--acc);border-radius:50%;animation:pulse 2s ease-in-out infinite}
  .R-back{font-family:var(--fm);font-size:.65rem;letter-spacing:.15em;text-transform:uppercase;color:var(--txt2);cursor:none;transition:color var(--tr)}
  .R-back:hover{color:var(--acc)}

  /* Reveal */
  .R-reveal{opacity:0;transform:translateY(24px);transition:opacity .75s ease,transform .75s ease}
  .R-reveal.vis{opacity:1;transform:translateY(0)}

  /* Progress bar */
  .R-progress{position:fixed;top:0;left:0;height:2px;background:var(--acc);z-index:9999;pointer-events:none;transition:width .1s linear}

  /* Keyframes */
  @keyframes pulse{0%,100%{opacity:1}50%{opacity:.25}}
  @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
  @keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}

  /* Responsive */
  @media(max-width:900px){
    .R-nav{padding:1rem 1.5rem}
    .R-navlinks{display:none}
    .R-hero{padding:0 1.5rem 4rem}
    .R-badges{display:none}
    .R-about-wrap,.R-skills-wrap,.R-contact-wrap{padding:5rem 1.5rem}
    .R-section{padding:5rem 1.5rem}
    .R-about-grid{grid-template-columns:1fr;gap:3rem}
    .R-proj-grid{grid-template-columns:1fr}
    .R-proj-feat{grid-column:span 1}
    .R-contact-grid{grid-template-columns:1fr;gap:3rem}
    .R-footer{padding:1.8rem 1.5rem}
    .R-footer-inner{flex-direction:column;text-align:center}
  }
`;

/* ── Hooks ───────────────────────────────────────────────────── */
function useScrolled(threshold = 50) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > threshold);
    window.addEventListener("scroll", handler, { passive: true });
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, [threshold]);
  return scrolled;
}

function useIntersection(ref, options = {}) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); obs.disconnect(); }
    }, { threshold: 0.12, ...options });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return visible;
}

/* ── Sub-Components ──────────────────────────────────────────── */
function Cursor() {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ mx: 0, my: 0, rx: 0, ry: 0 });
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const move = (e) => {
      pos.current.mx = e.clientX;
      pos.current.my = e.clientY;
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + "px";
        cursorRef.current.style.top  = e.clientY + "px";
      }
    };
    window.addEventListener("mousemove", move);

    let raf;
    const animate = () => {
      pos.current.rx += (pos.current.mx - pos.current.rx) * 0.12;
      pos.current.ry += (pos.current.my - pos.current.ry) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.left = pos.current.rx + "px";
        ringRef.current.style.top  = pos.current.ry + "px";
      }
      raf = requestAnimationFrame(animate);
    };
    animate();

    const on = () => setHovered(true);
    const off = () => setHovered(false);
    const els = document.querySelectorAll("a,button,.R-tag,.R-proj,.R-ci,.R-stat");
    els.forEach(el => { el.addEventListener("mouseenter", on); el.addEventListener("mouseleave", off); });

    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
      els.forEach(el => { el.removeEventListener("mouseenter", on); el.removeEventListener("mouseleave", off); });
    };
  }, []);

  return (
    <>
      <div ref={cursorRef} className={`R-cursor${hovered ? " h" : ""}`} />
      <div ref={ringRef}   className={`R-ring${hovered ? " h" : ""}`} />
    </>
  );
}

function ProgressBar() {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const handler = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setWidth(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);
  return <div className="R-progress" style={{ width: width + "%" }} />;
}

function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const visible = useIntersection(ref);
  return (
    <div
      ref={ref}
      className={`R-reveal${visible ? " vis" : ""} ${className}`}
      style={{ transitionDelay: delay + "s" }}
    >
      {children}
    </div>
  );
}

function SkillBar({ label, pct }) {
  const ref = useRef(null);
  const visible = useIntersection(ref, { threshold: 0.3 });
  return (
    <div ref={ref}>
      <div className="R-bar-lbl">
        <span>{label}</span>
        <span className="R-bar-pct">{pct}%</span>
      </div>
      <div className="R-bar-track">
        <div className="R-bar-fill" style={{ width: visible ? pct + "%" : "0%" }} />
      </div>
    </div>
  );
}

function ProjectCard({ project }) {
  const ref = useRef(null);
  const handleMove = useCallback((e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - r.left - r.width / 2) / (r.width / 2);
    const dy = (e.clientY - r.top - r.height / 2) / (r.height / 2);
    el.style.transform = `perspective(800px) rotateY(${dx * 3}deg) rotateX(${-dy * 3}deg)`;
  }, []);
  const handleLeave = useCallback(() => {
    if (ref.current) ref.current.style.transform = "";
  }, []);

  return (
    <div
      ref={ref}
      className={`R-proj${project.featured ? " R-proj-feat" : ""}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div className="R-proj-inner">
        <div className="R-proj-meta">
          <span className="R-proj-num">{project.num}</span>
          <span className="R-proj-yr">{project.year}</span>
        </div>
        <h3 className="R-proj-title">{project.title}</h3>
        <p className="R-proj-desc">{project.desc}</p>
        <div className="R-proj-tags">
          {project.tags.map(t => <span key={t} className="R-proj-tag">{t}</span>)}
        </div>
        <div className="R-proj-footer">
          <a href="#" className="R-proj-link">View Project →</a>
          <a href="#" className="R-proj-link R-proj-gh">GitHub ↗</a>
        </div>
      </div>
      <div className="R-proj-glow" />
    </div>
  );
}

/* ── Main App ────────────────────────────────────────────────── */
export default function App() {
  const scrolled = useScrolled();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  // Inject CSS once
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = CSS;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setSent(false), 5000);
    }, 1800);
  };

  const marqueeDup = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <>
      <Cursor />
      <ProgressBar />

      {/* Nav */}
      <nav className={`R-nav${scrolled ? " sc" : ""}`}>
        <div className="R-logo">AS<span>.</span></div>
        <div className="R-navlinks">
          {NAV_LINKS.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`}>{l}</a>
          ))}
        </div>
      </nav>

      {/* Hero */}
      <section className="R-hero" id="hero">
        <div className="R-hero-grid" />
        <div className="R-hero-content">
          <div className="R-hero-tag">
            <span className="R-tag-dot" />
            Available for work — Open to opportunities
          </div>
          <h1 className="R-hero-name">
            Ashray<br /><em>Samal.</em>
          </h1>
          <p className="R-hero-sub">
            Full-Stack Web Developer crafting fast, beautiful, and accessible digital experiences — from pixel-perfect UIs to scalable backend systems.
          </p>
          <div className="R-hero-cta">
            <a href="#projects" className="R-btn R-btn-p">View My Work</a>
            <a href="#contact"  className="R-btn R-btn-o">Get In Touch</a>
          </div>
        </div>
        <div className="R-badges">
          {["React.js","Node.js","TypeScript","Next.js","MongoDB"].map((b, i) => (
            <span key={b} className="R-badge" style={{ animationDelay: i * 0.6 + "s" }}>{b}</span>
          ))}
        </div>
      </section>

      {/* Marquee */}
      <div className="R-marquee">
        <div className="R-marquee-track">
          {marqueeDup.map((item, i) => (
            <span key={i} className={item === "·" ? "R-m-dot" : "R-m-item"}>{item}</span>
          ))}
        </div>
      </div>

      {/* About */}
      <div className="R-about-wrap" id="about">
        <div className="R-about-grid">
          <div className="R-about-text">
            <Reveal><span className="R-eyebrow">01 — About Me</span></Reveal>
            <Reveal delay={0.05}>
              <h2 className="R-heading">Turning ideas<br />into <em>reality</em></h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p>Hey! I'm <strong>Ashray Samal</strong>, a passionate full-stack web developer based in India. I specialize in modern JavaScript ecosystems and crafting interfaces that are both functional and delightful.</p>
              <p>I believe great software is built on <strong>empathy for the user</strong>, obsessive attention to detail, and a relentless drive to ship clean, scalable code.</p>
              <p>I thrive in collaborative, fast-moving teams and love translating complex problems into elegant solutions — whether it's a design system or a distributed API.</p>
              <div className="R-about-links">
                <a href="#contact" className="R-btn R-btn-p">Hire Me</a>
                <a href="#" className="R-btn R-btn-g">Download CV ↓</a>
              </div>
            </Reveal>
          </div>
          <div>
            <Reveal delay={0.15}>
              <div className="R-stats">
                {STATS.map(s => (
                  <div key={s.label} className="R-stat">
                    <div className="R-stat-n">{s.num}</div>
                    <div className="R-stat-l">{s.label}</div>
                  </div>
                ))}
              </div>
              <div className="R-quote">
                <blockquote>Code is poetry — every line matters.</blockquote>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Skills */}
      <div className="R-skills-wrap" id="skills">
        <div className="R-skills-inner">
          <Reveal><span className="R-eyebrow">02 — Skills</span></Reveal>
          <Reveal delay={0.05}><h2 className="R-heading">My Toolkit</h2></Reveal>
          <Reveal delay={0.1}>
            <div className="R-sg-grid">
              {SKILL_GROUPS.map(g => (
                <div key={g.name} className="R-sg">
                  <div className="R-sg-hdr">
                    <span className="R-sg-icon">◆</span>
                    <span className="R-sg-name">{g.name}</span>
                  </div>
                  <div className="R-tags">
                    {g.items.map(item => <span key={item} className="R-tag">{item}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="R-bars">
              {SKILL_BARS.map(b => <SkillBar key={b.label} {...b} />)}
            </div>
          </Reveal>
        </div>
      </div>

      {/* Projects */}
      <div style={{ padding: "8rem 3rem", background: "var(--bg)" }} id="projects">
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <Reveal><span className="R-eyebrow">03 — Projects</span></Reveal>
          <Reveal delay={0.05}><h2 className="R-heading">Selected Work</h2></Reveal>
          <Reveal delay={0.1}>
            <div className="R-proj-grid">
              {PROJECTS.map(p => <ProjectCard key={p.title} project={p} />)}
            </div>
          </Reveal>
        </div>
      </div>

      {/* Contact */}
      <div className="R-contact-wrap" id="contact">
        <div className="R-contact-inner">
          <Reveal><span className="R-eyebrow">04 — Contact</span></Reveal>
          <Reveal delay={0.05}>
            <h2 className="R-contact-heading">
              Let's build<br /><em className="R-acc-text">something great.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="R-contact-sub">
              I'm currently open to freelance work and full-time roles. If you have a project or just want to say hi, my inbox is always open.
            </p>
          </Reveal>
          <div className="R-contact-grid">
            <Reveal delay={0.1}>
              <div className="R-clinks">
                {CONTACT_LINKS.map(l => (
                  <a key={l.label} href={l.href} className="R-ci">
                    <span className="R-ci-icon">{l.icon}</span>
                    <div>
                      <div className="R-ci-lbl">{l.label}</div>
                      <div className="R-ci-val">{l.val}</div>
                    </div>
                    <span className="R-ci-arr">↗</span>
                  </a>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <form className="R-form" onSubmit={handleSubmit}>
                <div className="R-fg">
                  <label>Name</label>
                  <input type="text" placeholder="Your name" required
                    value={formData.name}
                    onChange={e => setFormData(p => ({ ...p, name: e.target.value }))} />
                </div>
                <div className="R-fg">
                  <label>Email</label>
                  <input type="email" placeholder="your@email.com" required
                    value={formData.email}
                    onChange={e => setFormData(p => ({ ...p, email: e.target.value }))} />
                </div>
                <div className="R-fg">
                  <label>Message</label>
                  <textarea rows={5} placeholder="Tell me about your project..." required
                    value={formData.message}
                    onChange={e => setFormData(p => ({ ...p, message: e.target.value }))} />
                </div>
                <button type="submit" className="R-btn R-btn-p R-btn-full" disabled={sending}>
                  {sending ? "Sending..." : "Send Message →"}
                </button>
                <div className={`R-form-ok${sent ? " show" : ""}`}>✓ Message sent! I'll get back to you soon.</div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="R-footer">
        <div className="R-footer-inner">
          <div className="R-footer-logo">AS<span>.</span></div>
          <div className="R-footer-txt">
            <span className="R-live" />
            Designed &amp; Built by <strong style={{ color: "var(--txt)", marginLeft: 4 }}>Ashray Samal</strong>
            <span style={{ marginLeft: 4 }}>© 2026</span>
          </div>
          <a href="#hero" className="R-back">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}