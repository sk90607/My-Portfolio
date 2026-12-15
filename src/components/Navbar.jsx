import { useState } from "react";
import navigation from "../data/navigation";
import profile from "../data/profile";
import useScrollSpy from "../hooks/useScrollSpy";

const sectionIds = navigation.map((item) => item.id);

export default function Navbar() {
  const activeId = useScrollSpy(sectionIds);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <nav className="navbar__inner" aria-label="Main navigation">
        <a href="#top" className="navbar__brand">
          {profile.name}
        </a>

        <button
          className="navbar__toggle"
          aria-expanded={menuOpen}
          aria-controls="nav-links"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="sr-only">Toggle menu</span>
          <span className="navbar__bars" aria-hidden="true" />
        </button>

        <ul
          id="nav-links"
          className={`navbar__links ${menuOpen ? "navbar__links--open" : ""}`}
        >
          {navigation.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={activeId === item.id ? "is-active" : ""}
                aria-current={activeId === item.id ? "true" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
