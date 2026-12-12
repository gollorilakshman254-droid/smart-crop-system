
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Sprout,
  Menu,
  X,
  ArrowRight,
} from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="navbar">
      <Link to="/" className="brand" onClick={closeMenu}>
        <span className="brand-icon">
          <Sprout size={25} />
        </span>
        <span>
          Smart<span className="brand-green">Crop</span>
        </span>
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        {open ? <X /> : <Menu />}
      </button>

      <nav className={open ? "nav-links active" : "nav-links"}>
        <Link to="/" onClick={closeMenu}>Home</Link>

        <Link to="/#about" onClick={closeMenu}>About</Link>

        <Link to="/#services" onClick={closeMenu}>Services</Link>

        <Link to="/#crops" onClick={closeMenu}>Crops</Link>

        <Link to="/#contact" onClick={closeMenu}>Contact</Link>

        <Link to="/login" onClick={closeMenu}>Login</Link>

        <Link to="/register" onClick={closeMenu}>Register</Link>

        <Link
          className="nav-button"
          to="/soil-form"
          onClick={closeMenu}
        >
          Get Recommendation <ArrowRight size={16} />
        </Link>
      </nav>
    </header>
  );
}
