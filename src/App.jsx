import React from "react";

const projects = [
  {
    title: "Ranchi Municipal Corporation (RMC)",
    link: "https://municipalservices.jharkhand.gov.in/",
    stack: ["PHP", "CodeIgniter", "MySQL", "Gov Platform"],
    points: [
      "Citizen-centric digital services with end-to-end feature delivery and production support.",
      "Worked on performance fixes and stability improvements in a live system.",
    ],
  },
  {
    title: "Indian Steel Association",
    link: "https://indsteel.org/",
    stack: ["React", "REST APIs", "UI Components"],
    points: [
      "Built reusable React UI components and integrated REST APIs.",
      "Collaborated with backend to deliver stable, responsive pages.",
    ],
  },
  {
    title: "E-Commerce Website",
    link: "https://panachebydivya.com/",
    stack: ["PHP", "Backend", "Payments/Orders"],
    points: [
      "Delivered production e-commerce site with core catalog and order flows.",
      "Focused on maintainability and clean module structure.",
    ],
  },
  {
    title: "University Website",
    link: "https://www.yspuniversity.ac.in/",
    stack: ["Web App", "CMS/Frontend", "Deployment"],
    points: [
      "Developed and deployed public-facing university website.",
      "Ensured responsive UI and smooth content presentation.",
    ],
  },
];

const chips = [
  "Laravel 11",
  "CodeIgniter 3/4",
  "PHP",
  "React",
  "PostgreSQL",
  "MySQL",
  "Redis",
  "AWS (EC2/S3/RDS)",
  "Docker",
  "GitHub Actions (CI/CD)",
];

export default function App() {
  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* Header */}
        <header style={styles.header}>
          <div>
            <h1 style={styles.h1}>Mithlesh Patel</h1>
            <p style={styles.subtitle}>
              Backend-heavy Full Stack Developer — Laravel 11, CodeIgniter 3/4, React • PostgreSQL/MySQL • Redis • AWS • Docker • CI/CD
            </p>
            <p style={styles.about}>
              I build and maintain production web applications end-to-end: APIs, database design, performance optimization,
              Redis caching, AWS deployments, and CI/CD. I’ve delivered 40+ projects across government, education, and e-commerce.
            </p>
          </div>

          <div style={styles.ctaBox}>
            <a style={styles.primaryBtn} href="mailto:techie.mithlesh@gmail.com">
              Email Me
            </a>
            <a style={styles.secondaryBtn} href="https://www.linkedin.com/in/mithlesh-12/" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a style={styles.secondaryBtn} href="https://github.com/techiemithlesh" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <div style={styles.smallText}>
              Location: Ranchi, India • Remote-ready
            </div>
          </div>
        </header>

        {/* Skills */}
        <section style={styles.section}>
          <h2 style={styles.h2}>Core Skills</h2>
          <div style={styles.chipsWrap}>
            {chips.map((c) => (
              <span key={c} style={styles.chip}>
                {c}
              </span>
            ))}
          </div>

          <div style={styles.skillGrid}>
            <div style={styles.card}>
              <h3 style={styles.h3}>Backend</h3>
              <ul style={styles.ul}>
                <li>REST APIs, Auth & RBAC, Cron/Scheduler, Webhooks</li>
                <li>Service-layer patterns, reusable modules, clean architecture</li>
                <li>Performance: query optimization, indexing, caching strategies</li>
              </ul>
            </div>
            <div style={styles.card}>
              <h3 style={styles.h3}>Databases</h3>
              <ul style={styles.ul}>
                <li>PostgreSQL/MySQL schema design, joins, indexes, transactions</li>
                <li>Speed-ups by refactoring slow queries and improving DB access patterns</li>
                <li>Redis caching to reduce DB load and improve responsiveness</li>
              </ul>
            </div>
            <div style={styles.card}>
              <h3 style={styles.h3}>DevOps</h3>
              <ul style={styles.ul}>
                <li>AWS (EC2, S3, RDS) deployments and secure file storage workflows</li>
                <li>Dockerized apps + GitHub Actions CI/CD (2–3 projects)</li>
                <li>Linux + Nginx/Apache basics, production support, stability</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section style={styles.section}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.h2}>Projects</h2>
            <div style={styles.mini}>
              Live links included • (Add GitHub repos here as you publish)
            </div>
          </div>

          <div style={styles.projectsGrid}>
            {projects.map((p) => (
              <article key={p.title} style={styles.projectCard}>
                <div style={styles.projectTop}>
                  <h3 style={styles.h3}>{p.title}</h3>
                  <a href={p.link} target="_blank" rel="noreferrer" style={styles.link}>
                    Visit ↗
                  </a>
                </div>
                <div style={styles.stackWrap}>
                  {p.stack.map((s) => (
                    <span key={s} style={styles.stackChip}>
                      {s}
                    </span>
                  ))}
                </div>
                <ul style={styles.ul}>
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section style={styles.footer}>
          <div style={styles.footerCard}>
            <h2 style={styles.h2}>Let’s work together</h2>
            <p style={styles.about}>
              I’m open to remote roles focused on Backend (Laravel/CI) or Full Stack (React + Laravel/CI), especially systems that
              need performance, reliability, and clean deployments.
            </p>
            <div style={styles.footerBtns}>
              <a style={styles.primaryBtn} href="mailto:techie.mithlesh@gmail.com">
                Email Me
              </a>
              <a style={styles.secondaryBtn} href="https://www.linkedin.com/in/mithlesh-12/" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a style={styles.secondaryBtn} href="https://github.com/techiemithlesh" target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
          </div>
          <div style={styles.copyright}>
            © {new Date().getFullYear()} Mithlesh Patel
          </div>
        </section>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#0b1220",
    color: "#e8eefc",
    fontFamily:
      'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"',
  },
  container: { maxWidth: 980, margin: "0 auto", padding: "32px 16px 60px" },
  header: {
    display: "grid",
    gridTemplateColumns: "1.3fr 0.7fr",
    gap: 18,
    alignItems: "start",
    marginBottom: 28,
  },
  h1: { fontSize: 42, margin: 0, letterSpacing: 0.2 },
  subtitle: { marginTop: 10, opacity: 0.9, lineHeight: 1.4 },
  about: { marginTop: 12, opacity: 0.85, lineHeight: 1.6 },
  ctaBox: {
    border: "1px solid rgba(255,255,255,0.10)",
    background: "rgba(255,255,255,0.04)",
    borderRadius: 14,
    padding: 16,
    display: "grid",
    gap: 10,
  },
  primaryBtn: {
    display: "inline-block",
    textAlign: "center",
    padding: "12px 14px",
    borderRadius: 12,
    background: "#e8eefc",
    color: "#0b1220",
    textDecoration: "none",
    fontWeight: 700,
  },
  secondaryBtn: {
    display: "inline-block",
    textAlign: "center",
    padding: "12px 14px",
    borderRadius: 12,
    border: "1px solid rgba(255,255,255,0.14)",
    color: "#e8eefc",
    textDecoration: "none",
    fontWeight: 600,
    background: "rgba(255,255,255,0.03)",
  },
  smallText: { fontSize: 13, opacity: 0.75, marginTop: 4, textAlign: "center" },
  section: { marginTop: 26 },
  sectionHeader: { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 },
  h2: { fontSize: 22, margin: "0 0 12px" },
  h3: { fontSize: 16, margin: "0 0 10px" },
  mini: { fontSize: 13, opacity: 0.75 },
  chipsWrap: { display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 14 },
  chip: {
    fontSize: 13,
    padding: "6px 10px",
    borderRadius: 999,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(255,255,255,0.03)",
  },
  skillGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 12,
  },
  card: {
    border: "1px solid rgba(255,255,255,0.10)",
    background: "rgba(255,255,255,0.04)",
    borderRadius: 14,
    padding: 14,
  },
  ul: { margin: 0, paddingLeft: 18, lineHeight: 1.7, opacity: 0.9 },
  projectsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: 12,
  },
  projectCard: {
    border: "1px solid rgba(255,255,255,0.10)",
    background: "rgba(255,255,255,0.04)",
    borderRadius: 14,
    padding: 14,
  },
  projectTop: { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 10 },
  link: { color: "#e8eefc", opacity: 0.9, textDecoration: "none", fontWeight: 600 },
  stackWrap: { display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 10 },
  stackChip: {
    fontSize: 12,
    padding: "5px 9px",
    borderRadius: 999,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(255,255,255,0.03)",
    opacity: 0.95,
  },
  footer: { marginTop: 26 },
  footerCard: {
    border: "1px solid rgba(255,255,255,0.10)",
    background: "rgba(255,255,255,0.04)",
    borderRadius: 14,
    padding: 16,
  },
  footerBtns: { display: "flex", flexWrap: "wrap", gap: 10, marginTop: 12 },
  copyright: { marginTop: 14, opacity: 0.65, fontSize: 13, textAlign: "center" },
};
