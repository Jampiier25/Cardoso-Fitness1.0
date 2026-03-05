import React, { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => setOpen(!open);

  return (
    <header>
      <div  className="logo"><h1 ><a href="/">Cardoso Fitness</a></h1></div>

      <nav className={open ? "nav-links open" : "nav-links"}>
        <a href="/reels" onClick={() => setOpen(false)}>
        </a>
        <a href="/ContactInfo" onClick={() => setOpen(false)}>Contact</a>
        {/* más enlaces si quieres */}
      </nav>

      <div className="burger" onClick={toggleMenu}>
        <div></div>
        <div></div>
        <div></div>
      </div>
    </header>
  );
}

export default Navbar;