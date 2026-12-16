import "./Experience.css";

// Edit Info
const data = {
  name: "Artsiom Baranovich",
  subline: ["Computer Science · University of Minnesota · GPA 3.79", "Minneapolis, MN · Studying abroad in Madrid"],
  links: { email: "mailto:artsiombaranovich1@gmail.com", linkedin: "https://linkedin.com/in/abaranovich", github: "https://github.com/Artzem", pdf: "/Baranovich_Resume.pdf" },
  experience: [
    { title: "Data & Recruiting Operations Intern", sub: "MCR International · Madrid, Spain", date: "Sep 2026 –",
      text: "Built a CV conversion tool that turns PDF/DOCX résumés into branded PDFs, cutting up to an hour of manual work to seconds. Also cleaned ~11,000 candidate records for CRM re-import.",
      stack: ["Python", "FastAPI", "Microsoft Copilot"] },
    { title: "Managing Employee", sub: "VladBar LLC · Maple Grove, MN", date: "Jun 2025 –",
      text: "Built a custom CRM that auto-logs inbound leads from Gmail, plus the company website. Run daily operations and Google Ads remotely from Spain.",
      stack: ["React", "Node.js", "Express", "Supabase", "Gmail API", "Next.js"] },
    { title: "Licensed Real Estate Agent (MN)", sub: "Bridge Realty Minnesota", date: "Mar 2026 –",
      text: "Represent buyers and sellers from offer through closing, coordinating lenders, inspectors, and title companies." }
  ],
  projects: [
    { title: "SKOR Creative Store", sub: "Paying client · MN photographer", date: "Aug 2026",
      text: "Digital storefront selling sound packs and Premiere Pro presets. Stripe checkout with duplicate-proof webhooks, expiring download links, and automated tests.",
      stack: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "Stripe", "Cloudflare R2", "Docker"] },
    { title: "Unix Shell (CSCI 3081W)", sub: "Built with a remote partner", date: "Fall 2026",
      text: "Shell with fork/exec, pipes, and I/O redirection, designed with Command and Factory patterns. Tested in CI and checked for memory leaks.",
      stack: ["C++17", "CMake", "Catch2", "GitHub Actions", "Valgrind"] },
    { title: "Fitness Tracker App", sub: "Personal project, in daily use", date: "2026",
      text: "Calorie and protein tracking with photo food logging, and a one-tap workout logger that syncs across phone and web." }
  ],
  education: [
    { title: "University of Minnesota – Twin Cities", sub: "B.S. Computer Science · Minor in Business Law", date: "May 2028",
      text: "GPA 3.79 / 4.00, Dean's List every semester. Coursework includes Data Structures & Algorithms, Machine Architecture, and Discrete Mathematics." },
    { title: "Study Abroad – Madrid, Spain", sub: "Learning Abroad Center · Spanish host family", date: "Sep – Dec 2026",
      text: "Full CS course load abroad, working with a remote partner across a 7-hour time difference." }
  ],
  stack: [
    { label: "Languages", items: ["Java", "Python", "C", "C++", "C#", "TypeScript", "JavaScript", "SQL", "HTML/CSS"] },
    { label: "Frameworks & databases", items: ["React", "Next.js", "Node.js", "Express", "FastAPI", "PostgreSQL", "SQLite", "Supabase"] },
    { label: "Tools", items: ["Git/GitHub", "GitHub Actions", "Docker"] },
    { label: "AI-assisted development", items: ["Claude Code", "GitHub Copilot", "Microsoft Copilot", "OpenAI API"] },
    { label: "Spoken", items: ["English (native)", "Russian (fluent)"] }
  ]
};

function Entry({ e }) {
  return (
    <article className="entry">
      <div className="entry-head">
        <h3>{e.title}</h3>
        <span className="date">{e.date}</span>
      </div>
      {e.sub && <p className="sub">{e.sub}</p>}
      <p className="text">{e.text}</p>
      {e.stack && (
        <ul className="tags">
          {e.stack.map((t) => <li key={t}>{t}</li>)}
        </ul>
      )}
    </article>
  );
}

function EntryCard({ id, label, entries }) {
  return (
    <section className="card" aria-labelledby={id}>
      <h2 className="label" id={id}>{label}</h2>
      {entries.map((e) => <Entry key={e.title} e={e} />)}
    </section>
  );
}

export default function Experience() {
  const { subline, links, experience, projects, education, stack } = data;

  return (
    <main className="experience" id="experience">
      <div className="experience-hero">
        <h1>Résumé.</h1>
        <p className="subline">
          {subline.map((line) => <span key={line}>{line}</span>)}
        </p>
        <div className="actions">
          <a className="download" href={links.pdf} download>Download PDF</a>
          <div className="links">
            <a href={links.email}>Email<span aria-hidden="true">&nbsp;›</span></a>
            <a href={links.linkedin}>LinkedIn<span aria-hidden="true">&nbsp;›</span></a>
            <a href={links.github}>GitHub<span aria-hidden="true">&nbsp;›</span></a>
          </div>
        </div>
      </div>

      <div className="grid">
        <EntryCard id="experience-roles" label="Experience" entries={experience} />
        <EntryCard id="experience-projects" label="Projects" entries={projects} />
        <EntryCard id="experience-education" label="Education" entries={education} />

        <section className="card card--dark" aria-labelledby="experience-stack">
          <h2 className="label" id="experience-stack">Tech stack</h2>
          {stack.map((group) => (
            <div key={group.label}>
              <h3 className="group-label">{group.label}</h3>
              <ul className="chips">
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
