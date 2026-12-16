import "./Work.css";
import SkorShot from "../../assets/SkoreCreative.png";
import VladShot from "../../assets/VladBar.png";
import LifeShot from "../../assets/LifeTracker.png"



// The Big Project
const FEATURED = {
  label: "Featured · 2026",
  title: "SKOR Creative Store",
  description:
    "Full-stack storefront for sound packs and Premiere Pro presets, with Stripe checkout.",
  href: "/work/skor-store",
};

// Rest of the Projects
const PROJECTS = [
  {
    title: "VladBar LLC",
    description: "Live site for a Twin Cities bathroom remodeling company",
    stack: "React, Vercel, Supabase",
    href: "/work/vladbar-llc",
    dark: false,
    image: VladShot,

  },
  
  {
    title: "LifeTracker",
    description: "Habit and finance tracker",
    stack: "React, Node, Supabase",
    href: "/work/life-tracker",
    dark: true,
    image: LifeShot,
  },
  
//   {
//   title: "Apply Bot",
//   description: "Finds internships and drafts cover letters automatically",
//   stack: "Next.js, SQLite, OpenAI API",
//   dark: false,
// }
  
 
];

function Work() {
  return (
    // id="work" is what the navbar's #work link scrolls to
    <section id="work" className="work">
      {/* keeps the content centered and no wider than 1200px */}
      <div className="work__inner">
        <h2 className="work__title">Work.</h2>
        <p className="work__lead">Things I've designed, built, and shipped.</p>

        {/* featured card: the whole card is one link */}
        <a className="work__featured" href={FEATURED.href}>
          <div className="work__featured-text">
            <span className="work__label">{FEATURED.label}</span>
            <h3 className="work__featured-title">{FEATURED.title}</h3>
            <p className="work__summary">{FEATURED.description}</p>
            <span className="work__link">Read case study ›</span>
          </div>

          {/* Photo For Featured Project */}
          <img className="work__shot work__shot--featured" src= {SkorShot} aria-hidden="true" />
           
        </a>

        <div className="work__grid">
          {/* .map() runs once per item in PROJECTS and returns one card for each.
              `key` is a unique value React uses to tell the cards apart when the
              list changes. Each href is different, so it works as the key. */}
          {PROJECTS.map((project) => (
            <a
              key={project.href}
              // if dark is true, add the modifier class too; if not, just the base class
              className={
                project.dark ? "work__card work__card--dark" : "work__card"
              }
              href={project.href}
            >
              <h3 className="work__card-title">{project.title}</h3>
              <p className="work__card-text">
                {project.description} · {project.stack}
              </p>

             {/* Photos For Rest Of The Projects */}
             {
             // Checks if we have photo
             project.image ? 
             // if yes display it
             (<img className ="work__shot work__shot--card" src={project.image} alt = {`${project.title} screenshot`} />) 
              :
              // if not then do default text
              (<div className="work__shot work__shot--card" aria-hidden="true">
    <span className="work__shot-label">screenshot</span>
  </div>)
             }
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Work;
