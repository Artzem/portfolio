// imports
import "./Hero.css";
import Pfp from "../../assets/pfp.jpeg";


function Hero() {
  return (
    <section className="hero">
      {/* keeps the content centered and splits it into two columns */}
      <div className="hero__inner">
        {/* left column: all the text */}
        <div className="hero__text">
          <p className="hero__eyebrow">Hi, I'm Artem.</p>

          {/* the span lets CSS dim just one word */}
          <h1 className="hero__title">
            I build software that feels <span className="hero__dim">obvious</span>.
          </h1>

          <p className="hero__lead">
            CS student at the University of Minnesota building full-stack web apps.
          </p>

          <div className="hero__actions">
            {/* page will be created later; switch to <Link> if I add React Router. */}
            <a href="#work" className="hero__button">
              See my work
            </a>

            {/* page will be created later; switch to <Link> if I add React Router. */}
            <a href="#experience" className="hero__link">
              Résumé ›
            </a>
          </div>
        </div>

        {/* right column: swap this whole div for <img className="hero__portrait" src="..." alt="..." /> later */}
         <img className="hero__portrait" src ={Pfp} alt = "Personal Photo of Me" />
      </div>
    </section>
  );
}

export default Hero;

