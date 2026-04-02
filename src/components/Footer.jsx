import { Link } from "react-router-dom";
import logo from "../assets/images/logo.png";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-black via-gray-900 to-black text-white mt-16">

      {/* 🔝 TOP SECTION */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10 text-center md:text-left">

        {/* 🎬 BRAND */}
        <div>
          <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
            <img
              src={logo}
              alt="GYAN Logo"
              className="w-12 h-12 object-contain drop-shadow-lg transition-transform hover:scale-110"
            />
            <h2 className="text-2xl font-bold text-yellow-400">
              GYAN Production
            </h2>
          </div>

          <p className="text-gray-400">
            Creating cinematic stories across India 🎥
          </p>

          {/* 🌐 SOCIAL ICONS */}
          <div className="flex justify-center md:justify-start gap-4 mt-5">
            {[
              { name: "📸", link: "#" }, // Instagram
              { name: "▶️", link: "#" }, // YouTube
              { name: "💼", link: "#" }, // LinkedIn
              { name: "🐦", link: "#" }, // Twitter
            ].map((icon, i) => (
              <a
                key={i}
                href={icon.link}
                className="bg-gray-800 p-3 rounded-full hover:bg-yellow-400 hover:text-black transition transform hover:scale-110"
              >
                {icon.name}
              </a>
            ))}
          </div>
        </div>

        {/* 🔗 QUICK LINKS */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li>
              <Link to="/" className="hover:text-yellow-400 transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-yellow-400 transition">
                About
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-yellow-400 transition">
                Services
              </Link>
            </li>
            <li>
              <Link to="/portfolio" className="hover:text-yellow-400 transition">
                Portfolio
              </Link>
            </li>
          </ul>
        </div>

        {/* 📞 CONTACT */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Contact</h3>
          <p className="text-gray-400">📍 India</p>
          <p className="text-gray-400">📧 info@gyanproduction.com</p>
          <p className="text-gray-400">📞 +91 98765 43210</p>
        </div>

      </div>

      {/* ✨ GLOW LINE */}
      <div className="h-[2px] bg-gradient-to-r from-yellow-400 via-pink-500 to-red-500"></div>

      {/* 🔻 BOTTOM */}
      <div className="text-center text-gray-500 py-4">
        © 2026 GYAN Production House. All Rights Reserved.
      </div>

    </footer>
  );
}