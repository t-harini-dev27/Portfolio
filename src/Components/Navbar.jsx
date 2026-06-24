import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const links = [
    "home",
    "about",
    "education",
    "skills",
    "portfolio",
    "resume",
    "contact",
  ];

  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      links.forEach((link) => {
        const section = document.getElementById(link);

        if (section) {
          const top = section.offsetTop - 120;
          const height = section.offsetHeight;

          if (
            window.scrollY >= top &&
            window.scrollY < top + height
          ) {
            setActive(link);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-black/90 backdrop-blur-md text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-3xl font-bold">
          My<span className="text-orange-500">Harini</span>
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 text-lg font-semibold">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link}`}
                onClick={() => setActive(link)}
                className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                  active === link ? "bg-orange-500" : ""
                }`}
              >
                {link.charAt(0).toUpperCase() + link.slice(1)}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="md:hidden bg-gray-900 flex flex-col items-center gap-4 py-5">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link}`}
                onClick={() => {
                  setActive(link);
                  setMenuOpen(false);
                }}
                className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                  active === link ? "bg-orange-500" : ""
                }`}
              >
                {link.charAt(0).toUpperCase() + link.slice(1)}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
};

export default Navbar;