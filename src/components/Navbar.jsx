import { useState } from "react";
import { RiCloseLine, RiMenu3Line } from "@remixicon/react";

import { NAVIGATION_LINKS } from "../constants";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = -85;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY + offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 px-4 pt-4 lg:top-6">
      {/* Desktop Navbar - Estilo Apple minimalista */}
      <div className="mx-auto hidden max-w-4xl rounded-full bg-black/40 backdrop-blur-2xl border border-white/10 shadow-2xl shadow-black/50 lg:flex lg:items-center lg:justify-between lg:px-8 lg:py-4">
        {/* Logo - Gris con azul sutil */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, "#hero")}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-gray-400 to-blue-400 text-base font-bold text-white transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-gray-400/50"
        >
          AL
        </a>

        {/* Links */}
        <ul className="flex items-center gap-10">
          {NAVIGATION_LINKS.map((item, index) => (
            <li key={index}>
              <a
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="relative text-lg font-medium text-gray-300 transition-all duration-300 
                           hover:text-white after:absolute after:bottom-[-6px] after:left-0 after:h-[2px] 
                           after:w-0 after:bg-gradient-to-r after:from-gray-300 after:to-white 
                           after:transition-all after:duration-500 hover:after:w-full"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile Navbar */}
      <div className="flex items-center justify-between rounded-2xl bg-black/40 backdrop-blur-2xl px-6 py-4 border border-white/10 lg:hidden">
        {/* Logo Mobile */}
        <a 
          href="#hero"
          onClick={(e) => handleLinkClick(e, "#hero")}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-gray-400 to-blue-400 text-base font-bold text-white"
        >
          AL
        </a>

        {/* Hamburger Button */}
        <button
          onClick={toggleMobileMenu}
          className="text-white focus:outline-none"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMobileMenuOpen ? (
            <RiCloseLine className="h-8 w-8" />
          ) : (
            <RiMenu3Line className="h-8 w-8" />
          )}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="mt-4 rounded-2xl bg-black/40 backdrop-blur-2xl border border-white/10 px-6 py-8 lg:hidden">
          <ul className="space-y-6">
            {NAVIGATION_LINKS.map((item, index) => (
              <li key={index}>
                <a
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="block text-2xl font-medium text-gray-300 transition-colors duration-300 hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;