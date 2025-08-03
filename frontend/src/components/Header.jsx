import React, { useEffect , useState } from 'react';
import "../style/Header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="logo">Portfolio</div>
      <nav className={`nav ${menuOpen ? 'active' : ''}`}>
        <a href="#" onClick={() => {
                document
                  .getElementById("intro")
                  .scrollIntoView({ behavior: "smooth" });
              }}>Intro</a>
        <a href="#" onClick={() => {
                document
                  .getElementById("about")
                  .scrollIntoView({ behavior: "smooth" });
              }}>About</a>
              <a href="#" onClick={() => {
                document
                  .getElementById("internship")
                  .scrollIntoView({ behavior: "smooth" });
              }}>Internship</a>
        <a href="#" onClick={() => {
                document
                  .getElementById("achievements")
                  .scrollIntoView({ behavior: "smooth" });
              }}>Achievements</a>
              <a href="#" onClick={() => {
                document
                  .getElementById("details")
                  .scrollIntoView({ behavior: "smooth" });
              }}>Details</a>
        <a href="#" onClick={() => {
                document
                  .getElementById("footer")
                  .scrollIntoView({ behavior: "smooth" });
              }}>Contact</a>
      </nav>
      <div
        className={`menu-toggle ${menuOpen ? 'open' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span className="bar top"></span>
        <span className="bar middle"></span>
        <span className="bar bottom"></span>
      </div>
    </header>
  );
}

export default Header;
