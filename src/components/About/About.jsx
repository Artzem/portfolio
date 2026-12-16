import "./About.css";

// Quick facts shown in the right column.
// Each item has a small `label` on top and a `value` below it.
const FACTS = [
  { label: "Based in", value: "Minnesota, USA" },
  { label: "Studying", value: "Bachelor's in Computer Science, minor in Business Law · University of Minnesota Twin Cities (2028)" },
  //{ label: "Focus", value: "Full-stack web development" },
  { label: "Languages", value: "English, Russian" },
  //{ label: "Currently", value: "Learning backend development" },
  { label: "Outside of code", value: "Electric guitar, pickleball, volleyball, and traveling" },
  { label: "Faith", value: "I love Jesus and serve at my church with the youth and worship team." },
];

// TRAVEL (commented out for now, add back after the first Vercel deploy)
// Countries I've visited, shown as small pills.
// TODO: add the rest of the countries yourself, one string per country.
// const COUNTRIES = ["United States", "Spain"];

// Travel photos. Each item has a `place` (used for the caption and the alt text).
// To add a real photo:
//   1. Put the file in src/assets
//   2. import it at the top, e.g. import madrid from "../../assets/madrid.jpg";
//   3. Add it to that item: { place: "Madrid, Spain", image: madrid }
// Without `image`, a striped placeholder is shown instead.
// const TRAVEL_PHOTOS = [
//   { place: "Madrid, Spain" },
//   { place: "Place 2" },
//   { place: "Place 3" },
//   { place: "Place 4" },
//   { place: "Place 5" },
//   { place: "Place 6" },
// ];

function About() {
  return (
    // The id="about" is what your navbar's #about link scrolls to
    <section id="about" className="about">
      <div className="about__inner">
        <h2 className="about__title">About.</h2>

        {/* Two columns: photo on the left, text on the right */}
        <div className="about__grid">
          {/* Left column: photo placeholder.
              When you have a real photo, import it at the top and swap this div for:
              <img className="about__photo" src={myPhoto} alt="Describe the photo here" />
              (an <img> always needs an alt, it's what screen readers read) */}
          <div className="about__photo" aria-hidden="true">
            <span className="about__photo-label">photo</span>
          </div>

          {/* Right column */}
          <div className="about__content">
            {/* PLACEHOLDER TEXT: replace both paragraphs with your own bio. */}
            <p className="about__bio">
             I'm a junior studying computer science at the University of Minnesota. I build full-stack web apps with React, Node, and Supabase, including a live site for my family's bathroom remodeling business, a storefront for a Minnesota photographer, and a tool that finds internships and drafts my cover letters. I'm learning backend development hands-on, one API and database at a time.
            </p>
            <p className="about__bio">
             Next, I'm working toward a software engineering internship for Summer 2027 in the Twin Cities, where I can ship real code on a team and learn from experienced engineers. I like working across the whole stack, from the interface to the database, and I care about building software that feels simple to use.
            </p>

            {/* Quick facts list.
                .map() loops over FACTS and returns one <div> per item.
                `key` gives React a unique, stable id for each item so it can
                track them when the list changes. The label is unique, so we use it. */}
            <dl className="about__facts">
              {FACTS.map((fact) => (
                <div className="about__fact" key={fact.label}>
                  <dt className="about__fact-label">{fact.label}</dt>
                  <dd className="about__fact-value">{fact.value}</dd>
                </div>
              ))}
            </dl>

            {/* TODO: replace your@email.com with your real email */}
            <a className="about__link" href="mailto:your@email.com">
              Get in touch ›
            </a>
          </div>
        </div>

        {/* TRAVEL (commented out for now, add back after the first Vercel deploy).
            To bring it back: delete the opening comment marker above and the closing one below,
            and uncomment COUNTRIES and TRAVEL_PHOTOS at the top of the file.

        Travel part, under the two columns
        <div className="about__travel">
          <h3 className="about__travel-title">Travel.</h3>
          <p className="about__travel-lead">I love to travel. Here's where I've been so far.</p>

          Country pills: same .map() + key idea, the country name is the key
          <ul className="about__countries">
            {COUNTRIES.map((country) => (
              <li className="about__country" key={country}>
                {country}
              </li>
            ))}
          </ul>

          Photo grid: one figure per item in TRAVEL_PHOTOS, keyed by place.
          If photo.image exists show the real <img>, otherwise the striped placeholder.
          <div className="about__travel-grid">
            {TRAVEL_PHOTOS.map((photo) => (
              <figure className="about__travel-item" key={photo.place}>
                <div className="about__travel-frame">
                  {photo.image ? (
                    <img
                      className="about__travel-img"
                      src={photo.image}
                      alt={`Travel photo: ${photo.place}`}
                    />
                  ) : (
                    <div className="about__travel-placeholder" aria-hidden="true">
                      <span className="about__photo-label">photo</span>
                    </div>
                  )}
                </div>
                <figcaption className="about__travel-caption">{photo.place}</figcaption>
              </figure>
            ))}
          </div>
        </div>
        */}
      </div>
    </section>
  );
}

export default About;
