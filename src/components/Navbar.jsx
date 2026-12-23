import { useEffect, useState } from "react";
import { RiCloseLine, RiMenu3Line } from "@remixicon/react";

import { NAVIGATION_LINKS } from "../constants";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      setPastHero(window.scrollY > 450);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = href === "#hero" ? 0 : -68;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY + offset;

      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`nav ${scrolled || isMobileMenuOpen ? "is-scrolled" : ""}`}>
      <div className="wrap nav-inner">
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, "#hero")}
          className="wordmark"
          aria-label="Ángel López, inicio"
        >
          Ángel López
        </a>

        {/* Desktop */}
        <div className="nav-desktop">
          <ul className="nav-links">
            {NAVIGATION_LINKS.map((item, index) => (
              <li key={index}>
                <a
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="nav-link"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={`${import.meta.env.BASE_URL}myresume.pdf`}
            download
            className="btn btn-dark"
            style={{ padding: "9px 16px", visibility: pastHero ? "visible" : "hidden" }}
          >
            Resume
          </a>
        </div>

        {/* Mobile */}
        <button
          className="nav-burger"
          onClick={() => setIsMobileMenuOpen((v) => !v)}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMobileMenuOpen ? (
            <RiCloseLine className="h-7 w-7" />
          ) : (
            <RiMenu3Line className="h-7 w-7" />
          )}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="nav-mobile">
          {NAVIGATION_LINKS.map((item, index) => (
            <a key={index} href={item.href} onClick={(e) => handleLinkClick(e, item.href)}>
              {item.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
