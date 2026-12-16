// import the React Concepts
import { useEffect, useState } from "react";
// import the styling sheet
import "./NavBar.css";

// array of 'links' than when clicked will transfer to diff page
const LINKS = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
];


function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState(window.location.hash);

  // Sticky header: show the bottom border only after the page scrolls
  useEffect(() => {

    const onScroll = () => setScrolled(window.scrollY > 0);
    onScroll();
    // { passive: true } tells the browser we never call preventDefault(),
    // so it can keep scrolling smooth without waiting on this handler
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);


  // closes the menu or changes its status 
  useEffect(() => {
    // if "menu" closed --> stop
    if (!menuOpen) return;
  
    // the function that gets called
    const onKeyDown =(e) =>
    {
       if (e.key ==="Escape")
       {
        setMenuOpen(false)
       }
    }
    // if key is pressed call the function
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);

    // runs in start and each time status of this changes
  }, [menuOpen]);


  // make the links work 
  const renderLink = (link) => (
    <a
      key={link.label}
      href={link.href}
      className="site-header__link"
    
      aria-current={!link.external && activeHash === link.href ? "page" : undefined}
      onClick={() => setMenuOpen(false)}
      
      {...(link.external && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {link.label}
    </a>
  );


  // build the class string: false values get removed by filter(Boolean)
  let classes = "site-header";
  if (scrolled) classes+= " is-scrolled";
  if (menuOpen) classes += " is-open";

  return (
    <header className={classes}>
      <nav className="site-header__nav" aria-label="Main">
        <a href="/" className="site-header__brand" onClick={() => setMenuOpen(false)}>
         
         {/* Logo - Top Left */}
          <span className="site-header__logo" aria-hidden="true">
            AB
          </span>
          <span className="site-header__name">Artsiom Baranovich</span>
        </a>

        {/* hamburger lines are drawn in CSS (::before / ::after), only shown on mobile */}
        <button
          type="button"
          className="site-header__menu-btn"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="site-header-links"
          onClick={() => setMenuOpen((open) => !open)}
        />

        {/* one list of links: a row on desktop, a fullscreen overlay on mobile (CSS decides) */}
        <div id="site-header-links" className="site-header__links">
          {LINKS.map(renderLink)}
        </div>
      </nav>
    </header>
  );
}

export default NavBar;
