import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import logo from "../assets/images/logo.png";

export default function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-lg bg-white/20 border-b border-white/30 shadow-sm">

      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">

        {/* 🎬 LOGO */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src={logo}
            alt="logo"
            className="w-10 h-10 object-contain transition-transform hover:scale-110"
          />
          <h1 className="text-lg md:text-xl font-semibold text-gray-800">
            GYAN Production
          </h1>
        </Link>

        {/* 💻 DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-8 text-gray-700 text-[15px] font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`relative transition ${
                location.pathname === link.path
                  ? "text-black"
                  : "hover:text-black"
              }`}
            >
              {link.name}

              {/* underline */}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-black transition-all duration-300 hover:w-full"></span>
            </Link>
          ))}
        </div>

        {/* 📱 MOBILE BUTTON */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-2xl text-gray-800"
          >
            {menuOpen ? "✖" : "☰"}
          </button>
        </div>
      </div>

      {/* 📱 MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden backdrop-blur-lg bg-white/30 px-6 pb-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className="block py-2 text-gray-700 border-b border-gray-200 hover:text-black"
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}