import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Accueil", "À propos", "Compétences", "Projets", "Contact"];

const SKILLS = {
  Backend: ["Java Spring Boot", "PHP Laravel", "Django", "REST API", "Python"],
  Frontend: ["React.js", "Vue.js", "JavaScript", "HTML5/CSS3", "Tailwind CSS"],
  "Bases de données": ["MySQL", "PostgreSQL", "Firebase", "SQLite"],
  "Outils & IA": ["Git", "GitHub", "Docker", "Postman", "OpenCV", "TensorFlow"],
};

const PROJECTS = [
  {
    id: "01",
    title: "AGORA-Campus",
    subtitle: "Gestion des Absences — IA Biométrique",
    description:
      "Pointage automatique par reconnaissance faciale (OpenCV) et QR code. Tableau de bord administrateur et statistiques en temps réel.",
    tags: ["Laravel", "Vue.js", "OpenCV", "QR Code", "MySQL", "IA"],
    color: "#5B8DEF",
  },
  {
    id: "02",
    title: "Ecoride",
    subtitle: "Application de covoiturage",
    description:
      "Plateforme de covoiturage connectant conducteurs et passagers pour faciliter les déplacements tout en réduisant les coûts et les émissions de CO₂.",
    tags: ["Spring Boot", "React.js", "MySQL", "Messagerie"],
    color: "#7B5EA7",
  },
  {
    id: "03",
    title: "Cabinet Ophtalmologique",
    subtitle: "Solution médicale complète",
    description:
      "Gestion des patients, rendez-vous, dossiers, ordonnances et facturation via API REST sécurisée avec authentification JWT.",
    tags: ["Fast Api", "React.js", "PostgreSQL", "REST API", "JWT"],
    color: "#5B8DEF",
  },
  {
    id: "04",
    title: "Incidents Informatiques",
    subtitle: "Plateforme de ticketing IT",
    description:
      "Workflow de résolution, assignation automatique et tableau de bord analytique pour la gestion des incidents IT.",
    tags: ["Django", "javascript", "SQLite", "REST API"],
    color: "#7B5EA7",
  },
  {
    id: "05",
    title: "Code Arena",
    subtitle: "Apprentissage & Réseau Social",
    description:
      "Plateforme de formation au code avec réseau social type LinkedIn : profils, publication de projets et mise en relation via websockets.",
    tags: ["react.js", "spring boot", "PostgreSQl", "WebSocket", "Java"],
    color: "#5B8DEF",
  },
];

const CERTIFICATIONS = [
  { org: "YaneCode Academy", title: "Développement Web, IA & Robotique/IoT" },
  { org: "Oracle", title: "SQL Explorer" },
  { org: "Oracle", title: "Java Foundations" },
  { org: "SalesforceTrailhead", title: "Concepts de base de l'accessibilité" },
  { org: "SalesforceTrailhead", title: "Salesforce CRM" },
  { org: "ReactJS for beginners", title: "SkillUP" }, // ✅ FIX 1 : virgule ajoutée ici
  { org: "Introduction to Git / intermediate Git", title: "datacamp" },
];

const ASSOCIATIONS = [
  {
    role: "Fondatrice & Vice-Présidente",
    org: "Club Multi Talents • Safi (2024)",
    desc: "Animation d'ateliers de développement personnel et de créativité étudiante.",
  },
  {
    role: "Trésorière",
    org: "Club Byte Brigade • ENSA Safi",
    desc: "Gestion financière et suivi budgétaire des projets techniques du club.",
  },
  {
    role: "Membre Active",
    org: "Club Speak Up • ENSA Safi",
    desc: "Débats et prise de parole en public pour renforcer la communication.",
  },
];

function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const handler = () => {
      const scrollY = window.scrollY + 100;
      let current = ids[0];
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) current = id;
      });
      setActive(current);
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [ids]);
  return active;
}

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function AnimatedSection({ children, className = "", delay = 0 }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hovered, setHovered] = useState(null);
  const sectionIds = ["accueil", "apropos", "competences", "projets", "contact"];
  const active = useScrollSpy(sectionIds);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const navMap = {
    Accueil: "accueil",
    "À propos": "apropos",
    Compétences: "competences",
    Projets: "projets",
    Contact: "contact",
  };

  return (
    <div style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif", background: "#0A0F1E", color: "#E8EBF4", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&family=Space+Grotesk:wght@400;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #0A0F1E; }
        ::-webkit-scrollbar-thumb { background: #3B5FC0; border-radius: 10px; }
        .tag { display: inline-block; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 500; letter-spacing: 0.03em; margin: 3px; background: rgba(91,141,239,0.12); color: #8BB4F8; border: 1px solid rgba(91,141,239,0.25); }
        .nav-link { cursor: pointer; padding: 6px 0; font-size: 14px; font-weight: 400; color: #8892A4; transition: color 0.2s; letter-spacing: 0.02em; text-decoration: none; }
        .nav-link:hover { color: #E8EBF4; }
        .nav-link.active { color: #7BAEFF; font-weight: 500; }
        .section-label { font-size: 11px; letter-spacing: 0.15em; text-transform: uppercase; color: #5B8DEF; font-weight: 500; margin-bottom: 10px; }
        .gradient-text { background: linear-gradient(135deg, #7BAEFF 0%, #A78BFA 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .glow-btn { background: linear-gradient(135deg, #3B5FC0, #6D4AE8); color: #fff; border: none; border-radius: 8px; padding: 12px 28px; font-size: 14px; font-weight: 500; cursor: pointer; letter-spacing: 0.02em; transition: transform 0.2s, box-shadow 0.2s; box-shadow: 0 4px 20px rgba(91,141,239,0.3); font-family: inherit; }
        .glow-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(91,141,239,0.45); }
        .glow-btn.secondary { background: transparent; border: 1px solid rgba(91,141,239,0.4); color: #7BAEFF; box-shadow: none; }
        .glow-btn.secondary:hover { background: rgba(91,141,239,0.08); }
        .card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07); border-radius: 16px; transition: border-color 0.2s, background 0.2s, transform 0.2s; }
        .card:hover { border-color: rgba(91,141,239,0.35); background: rgba(91,141,239,0.05); }
        .skill-bar-bg { background: rgba(255,255,255,0.05); border-radius: 4px; height: 4px; margin-top: 8px; overflow: hidden; }
        .skill-bar { height: 4px; border-radius: 4px; background: linear-gradient(90deg, #3B5FC0, #8B5CF6); transition: width 1.2s cubic-bezier(0.4,0,0.2,1); }
        .dot { width: 6px; height: 6px; border-radius: 50%; background: #5B8DEF; margin-top: 6px; flex-shrink: 0; }
        input, textarea { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; padding: 12px 16px; color: #E8EBF4; font-family: inherit; font-size: 14px; width: 100%; outline: none; transition: border-color 0.2s; }
        input:focus, textarea:focus { border-color: rgba(91,141,239,0.5); }
        input::placeholder, textarea::placeholder { color: #4A5568; }
        @media (max-width: 768px) {
          .hero-grid { flex-direction: column !important; }
          .skills-grid { grid-template-columns: 1fr 1fr !important; }
          .projects-grid { grid-template-columns: 1fr !important; }
          .contact-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 480px) {
          .skills-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: "rgba(10,15,30,0.85)", backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
        padding: "0 5vw",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: "60px",
      }}>
        <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 16, letterSpacing: "-0.02em" }}>
          <span className="gradient-text">TC</span>
          <span style={{ color: "#4A5568", marginLeft: 4 }}>/</span>
          <span style={{ color: "#8892A4", fontSize: 13, fontWeight: 400, marginLeft: 4 }}>Développeuse Fullstack</span>
        </span>

        {/* Desktop nav */}
        <div style={{ display: "flex", gap: 28, alignItems: "center" }} className="desktop-nav">
          {NAV_LINKS.map((l) => (
            <span key={l} className={`nav-link ${active === navMap[l] ? "active" : ""}`} onClick={() => scrollTo(navMap[l])}>
              {l}
            </span>
          ))}
          <a href="https://github.com/touria-chi" target="_blank" rel="noopener noreferrer"
            style={{ color: "#8892A4", textDecoration: "none", fontSize: 13, display: "flex", alignItems: "center", gap: 6, transition: "color 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.color = "#E8EBF4"}
            onMouseLeave={e => e.currentTarget.style.color = "#8892A4"}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
            </svg>
            GitHub
          </a>
        </div>

        {/* Mobile menu btn */}
        <button onClick={() => setMenuOpen(!menuOpen)}
          style={{ display: "none", background: "none", border: "none", color: "#8892A4", cursor: "pointer", padding: 4 }}
          className="mobile-menu-btn" aria-label="Menu">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></> : <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>}
          </svg>
        </button>
      </nav>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: "fixed", top: 60, left: 0, right: 0, zIndex: 99,
          background: "rgba(10,15,30,0.98)", borderBottom: "1px solid rgba(255,255,255,0.07)",
          padding: "20px 5vw 24px", display: "flex", flexDirection: "column", gap: 20,
        }}>
          {NAV_LINKS.map((l) => (
            <span key={l} className={`nav-link ${active === navMap[l] ? "active" : ""}`}
              onClick={() => scrollTo(navMap[l])} style={{ fontSize: 16 }}>
              {l}
            </span>
          ))}
        </div>
      )}

      {/* HERO */}
      <section id="accueil" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "100px 5vw 60px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "20%", left: "-10%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(59,95,192,0.12) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "40%", right: "-5%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />

        <div style={{ maxWidth: 1100, margin: "0 auto", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28 }}>
            <div style={{ width: 28, height: 1, background: "#3B5FC0" }} />
            <span style={{ fontSize: 12, letterSpacing: "0.2em", color: "#5B8DEF", textTransform: "uppercase", fontWeight: 500 }}>Disponible pour un stage</span>
          </div>

          <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(40px, 7vw, 80px)", fontWeight: 700, lineHeight: 1.05, letterSpacing: "-0.03em", marginBottom: 24 }}>
            <span style={{ display: "block", color: "#E8EBF4" }}>Touria</span>
            <span className="gradient-text" style={{ display: "block" }}>Chiguer</span>
          </h1>

          <p style={{ fontSize: "clamp(15px, 2vw, 18px)", color: "#6B7A99", maxWidth: 560, lineHeight: 1.75, marginBottom: 16 }}>
            Étudiante ingénieure en <span style={{ color: "#8BB4F8" }}>Génie Informatique & IA</span> à l'ENSA Safi.
            Spécialisée en développement Fullstack avec Java Spring Boot, Django, React et Vue.js.
          </p>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 40 }}>
            {["Spring Boot", "React.js", "Vue.js", "IA & OpenCV"].map(t => (
              <span key={t} className="tag" style={{ fontSize: 12 }}>{t}</span>
            ))}
          </div>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button className="glow-btn" onClick={() => scrollTo("projets")}>Voir mes projets →</button>
            <button className="glow-btn secondary" onClick={() => scrollTo("contact")}>Me contacter</button>
          </div>

          <div style={{ display: "flex", gap: 32, marginTop: 60, flexWrap: "wrap" }}>
            {[["5+", "Projets réalisés"], ["3", "Certifications"], ["ENSA Safi", "École d'ingénieurs"]].map(([n, l]) => (
              <div key={l}>
                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 24, fontWeight: 700, color: "#7BAEFF" }}>{n}</div>
                <div style={{ fontSize: 12, color: "#4A5568", marginTop: 2, letterSpacing: "0.03em" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* À PROPOS */}
      <section id="apropos" style={{ padding: "90px 5vw", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <AnimatedSection>
            <p className="section-label">À propos</p>
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(26px, 4vw, 42px)", fontWeight: 700, letterSpacing: "-0.02em", color: "#E8EBF4", marginBottom: 48 }}>
              Parcours & formation
            </h2>
          </AnimatedSection>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }} className="contact-grid">
            <AnimatedSection delay={0.1}>
              <div className="card" style={{ padding: "28px 32px", height: "100%" }}>
                <div style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "#5B8DEF", marginBottom: 20, fontWeight: 500 }}>Formation</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                  {[
                    { year: "2024 – présent", title: "Cycle Ingénieur — Génie Informatique & IA", school: "ENSA Safi" },
                    { year: "2022 – 2024", title: "Cycle Préparatoire Intégré", school: "ENSA Safi" },
                    { year: "2022", title: "Baccalauréat Sciences Physiques — très Bien", school: "Lycée Moulay Ismail, Sebt Gzoula" },
                  ].map((item) => (
                    <div key={item.year} style={{ display: "flex", gap: 16 }}>
                      <div>
                        <div className="dot" style={{ marginTop: 5 }} />
                      </div>
                      <div>
                        <div style={{ fontSize: 11, color: "#5B8DEF", letterSpacing: "0.05em", marginBottom: 4 }}>{item.year}</div>
                        <div style={{ fontSize: 15, color: "#D1D8E8", fontWeight: 500, lineHeight: 1.4 }}>{item.title}</div>
                        <div style={{ fontSize: 13, color: "#4A5568", marginTop: 2 }}>{item.school}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <AnimatedSection delay={0.15}>
                <div className="card" style={{ padding: "24px 28px" }}>
                  <div style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "#5B8DEF", marginBottom: 16, fontWeight: 500 }}>Expérience</div>
                  <div style={{ display: "flex", gap: 16 }}>
                    <div className="dot" style={{ marginTop: 5 }} />
                    <div>
                      <div style={{ fontSize: 11, color: "#5B8DEF", marginBottom: 3 }}>2024</div>
                      <div style={{ fontSize: 15, color: "#D1D8E8", fontWeight: 500 }}>Stage d'observation — Groupe OCP</div>
                      <div style={{ fontSize: 13, color: "#4A5568", marginTop: 4, lineHeight: 1.6 }}>
                        Gestion des incidents informatiques • Suivi des tickets et compréhension des processus de résolution.
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.2}>
                <div className="card" style={{ padding: "24px 28px" }}>
                  <div style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "#5B8DEF", marginBottom: 16, fontWeight: 500 }}>Vie associative</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    {ASSOCIATIONS.map((a) => (
                      <div key={a.org} style={{ display: "flex", gap: 12 }}>
                        <div className="dot" style={{ marginTop: 5 }} />
                        <div>
                          <div style={{ fontSize: 14, color: "#D1D8E8", fontWeight: 500 }}>{a.role}</div>
                          <div style={{ fontSize: 12, color: "#5B8DEF", margin: "2px 0" }}>{a.org}</div>
                          <div style={{ fontSize: 12, color: "#4A5568", lineHeight: 1.5 }}>{a.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.25}>
                <div className="card" style={{ padding: "24px 28px" }}>
                  <div style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "#5B8DEF", marginBottom: 14, fontWeight: 500 }}>Langues</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {[["Arabe", "Langue maternelle", 100], ["Français", "B2 — Intermédiaire supérieur", 78], ["Anglais", "B2 — Intermédiaire", 68]].map(([lang, level, pct]) => (
                      <div key={lang}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                          <span style={{ fontSize: 13, color: "#C8D3E8" }}>{lang}</span>
                          <span style={{ fontSize: 11, color: "#4A5568" }}>{level}</span>
                        </div>
                        <div className="skill-bar-bg"><div className="skill-bar" style={{ width: `${pct}%` }} /></div>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* COMPÉTENCES */}
      <section id="competences" style={{ padding: "90px 5vw", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <AnimatedSection>
            <p className="section-label">Compétences</p>
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(26px, 4vw, 42px)", fontWeight: 700, letterSpacing: "-0.02em", color: "#E8EBF4", marginBottom: 48 }}>
              Stack technique
            </h2>
          </AnimatedSection>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }} className="skills-grid">
            {Object.entries(SKILLS).map(([cat, items], ci) => (
              <AnimatedSection key={cat} delay={ci * 0.08}>
                <div className="card" style={{ padding: "24px 24px", height: "100%" }}>
                  <div style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "#5B8DEF", marginBottom: 18, fontWeight: 500 }}>{cat}</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {items.map((skill) => (
                      <div key={skill}
                        onMouseEnter={() => setHovered(skill)}
                        onMouseLeave={() => setHovered(null)}
                        style={{
                          display: "flex", alignItems: "center", gap: 10, cursor: "default",
                          transition: "transform 0.2s",
                          transform: hovered === skill ? "translateX(4px)" : "none",
                        }}>
                        <div style={{ width: 5, height: 5, borderRadius: "50%", background: hovered === skill ? "#7BAEFF" : "#3B5FC0", transition: "background 0.2s", flexShrink: 0 }} />
                        <span style={{ fontSize: 14, color: hovered === skill ? "#D1D8E8" : "#8892A4", transition: "color 0.2s" }}>{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Methodologies — ✅ FIX 2 : suppression du double attribut style */}
          <AnimatedSection delay={0.2}>
            <div className="card" style={{ padding: "24px 28px", marginTop: 20 }}>
              <div style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "#5B8DEF", marginBottom: 16, fontWeight: 500 }}>Méthodologies & pratiques</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {["Kanban / Scrum / Agile", "Tests API avec Postman", "UML & Merise", "Git / GitHub", "Architecture MVC & REST", "Travail en équipe", "Autonomie & rigueur"].map(m => (
                  <span key={m} className="tag">{m}</span>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* Certifications */}
          <AnimatedSection delay={0.25}>
            <div className="card" style={{ padding: "24px 28px", marginTop: 16 }}>
              <div style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "#5B8DEF", marginBottom: 16, fontWeight: 500 }}>Certifications</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
                {CERTIFICATIONS.map((c) => (
                  <div key={c.title} style={{ display: "flex", gap: 10, alignItems: "flex-start", minWidth: 200, flex: "1 1 200px" }}>
                    <div style={{ marginTop: 5, width: 18, height: 18, borderRadius: 4, background: "rgba(91,141,239,0.15)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
                        <path d="M3 8l4 4 6-7" stroke="#7BAEFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div>
                      <div style={{ fontSize: 13, color: "#D1D8E8", fontWeight: 500 }}>{c.title}</div>
                      <div style={{ fontSize: 11, color: "#4A5568", marginTop: 2 }}>{c.org}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* PROJETS */}
      <section id="projets" style={{ padding: "90px 5vw", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <AnimatedSection>
            <p className="section-label">Projets</p>
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(26px, 4vw, 42px)", fontWeight: 700, letterSpacing: "-0.02em", color: "#E8EBF4", marginBottom: 48 }}>
              Réalisations récentes
            </h2>
          </AnimatedSection>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }} className="projects-grid">
            {PROJECTS.map((p, i) => (
              <AnimatedSection key={p.id} delay={i * 0.07}>
                <div className="card" style={{ padding: "28px", height: "100%", display: "flex", flexDirection: "column" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                    <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 32, fontWeight: 700, color: "rgba(91,141,239,0.15)", lineHeight: 1 }}>{p.id}</span>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: p.color, boxShadow: `0 0 8px ${p.color}60`, marginTop: 6 }} />
                  </div>
                  <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 18, fontWeight: 600, color: "#E8EBF4", marginBottom: 4, letterSpacing: "-0.01em" }}>{p.title}</h3>
                  <p style={{ fontSize: 12, color: "#5B8DEF", marginBottom: 14, fontWeight: 500 }}>{p.subtitle}</p>
                  <p style={{ fontSize: 14, color: "#6B7A99", lineHeight: 1.7, marginBottom: 20, flex: 1 }}>{p.description}</p>
                  <div style={{ display: "flex", flexWrap: "wrap" }}>
                    {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "90px 5vw 100px", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <AnimatedSection>
            <p className="section-label">Contact</p>
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(26px, 4vw, 42px)", fontWeight: 700, letterSpacing: "-0.02em", color: "#E8EBF4", marginBottom: 16 }}>
              Travaillons ensemble
            </h2>
            <p style={{ fontSize: 16, color: "#6B7A99", marginBottom: 48, maxWidth: 500 }}>
              Je suis à la recherche d'un stage en développement fullstack. N'hésitez pas à me contacter !
            </p>
          </AnimatedSection>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }} className="contact-grid">
            <AnimatedSection delay={0.1}>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {[
                  { icon: "✉", label: "Email", value: "tchiguer539@gmail.com", href: "mailto:tchiguer539@gmail.com" },
                  { icon: "📱", label: "Téléphone", value: "0655 869 387", href: "tel:0655869387" },
                  { icon: "📍", label: "Localisation", value: "Safi, Maroc", href: null },
                  { icon: "🔗", label: "GitHub", value: "github.com/touria-chi", href: "https://github.com/touria-chi" },
                ].map((item) => (
                  <div key={item.label} className="card" style={{ padding: "18px 22px", display: "flex", gap: 16, alignItems: "center" }}>
                    <div style={{ width: 38, height: 38, borderRadius: 8, background: "rgba(91,141,239,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>
                      {item.icon}
                    </div>
                    <div>
                      <div style={{ fontSize: 11, color: "#4A5568", letterSpacing: "0.05em", marginBottom: 2 }}>{item.label}</div>
                      {item.href ? (
                        <a href={item.href} target="_blank" rel="noopener noreferrer" style={{ fontSize: 14, color: "#8BB4F8", textDecoration: "none", transition: "color 0.2s" }}
                          onMouseEnter={e => e.target.style.color = "#C4D7FF"}
                          onMouseLeave={e => e.target.style.color = "#8BB4F8"}>
                          {item.value}
                        </a>
                      ) : (
                        <div style={{ fontSize: 14, color: "#D1D8E8" }}>{item.value}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.15}>
              <form
                onSubmit={(e) => { e.preventDefault(); alert("Message envoyé ! (connectez ce formulaire à un service d'emailing)"); }}
                style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div>
                    <label style={{ fontSize: 11, color: "#4A5568", letterSpacing: "0.05em", display: "block", marginBottom: 6 }}>NOM</label>
                    <input type="text" placeholder="Votre nom" required />
                  </div>
                  <div>
                    <label style={{ fontSize: 11, color: "#4A5568", letterSpacing: "0.05em", display: "block", marginBottom: 6 }}>EMAIL</label>
                    <input type="email" placeholder="votre@email.com" required />
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: 11, color: "#4A5568", letterSpacing: "0.05em", display: "block", marginBottom: 6 }}>SUJET</label>
                  <input type="text" placeholder="Proposition de stage, collaboration..." required />
                </div>
                <div>
                  <label style={{ fontSize: 11, color: "#4A5568", letterSpacing: "0.05em", display: "block", marginBottom: 6 }}>MESSAGE</label>
                  <textarea rows={5} placeholder="Votre message..." required style={{ resize: "vertical" }} />
                </div>
                <button type="submit" className="glow-btn" style={{ marginTop: 4 }}>Envoyer le message →</button>
              </form>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.05)", padding: "24px 5vw", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 14, fontWeight: 600 }}>
          <span className="gradient-text">Touria Chiguer</span>
        </span>
        <span style={{ fontSize: 12, color: "#2D3748" }}>© 2024 · Développé avec React</span>
        <a href="https://github.com/touria-chi" target="_blank" rel="noopener noreferrer"
          style={{ fontSize: 12, color: "#4A5568", textDecoration: "none", transition: "color 0.2s" }}
          onMouseEnter={e => e.target.style.color = "#7BAEFF"}
          onMouseLeave={e => e.target.style.color = "#4A5568"}>
          github.com/touria-chi
        </a>
      </footer>
    </div>
  );
}