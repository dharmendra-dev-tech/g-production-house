import { useEffect, useState } from "react";
import logo from "../assets/images/logo.png";

export default function Home() {
  const images = [
    "https://images.unsplash.com/photo-1517602302552-471fe67acf66?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1497032205916-ac775f0649ae?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=1200&q=80"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === images.length - 1 ? 0 : prev + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gradient-to-br from-pink-300 via-yellow-200 to-blue-300 text-gray-800">

      {/* 🎬 HERO SECTION */}
      <div className="text-center py-16 px-4">

        {/* 🖼️ LOGO */}
        <img
          src={logo}
          alt="GYAN Production House Logo"
          className="w-28 mx-auto mb-4 drop-shadow-lg hover:scale-110 transition"
        />

        <h1 className="text-3xl md:text-4xl font-semibold text-red-600 mb-2">
          GYAN Production House
        </h1>

        <h2 className="text-5xl md:text-6xl font-bold mb-6">
          We Create Cinematic Stories 🎥
        </h2>

        <p className="text-lg">
          Film Production | Ads | Music Videos | OTT Content | Albums
        </p>
      </div>

      {/* 🎥 SLIDER */}
      <div className="relative w-[95%] md:w-[85%] mx-auto h-[400px] overflow-hidden rounded-3xl shadow-xl group">

        {/* IMAGE WITH FADE ANIMATION */}
        <img
          key={currentIndex}
          src={images[currentIndex]}
          alt="slider"
          className="w-full h-full object-cover animate-fadeIn"
        />

        {/* ⬅️ LEFT BUTTON */}
        <button
          onClick={() =>
            setCurrentIndex(
              currentIndex === 0 ? images.length - 1 : currentIndex - 1
            )
          }
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/70 px-3 py-2 rounded-full opacity-0 group-hover:opacity-100 transition hover:bg-white"
        >
          ◀
        </button>

        {/* ➡️ RIGHT BUTTON */}
        <button
          onClick={() =>
            setCurrentIndex(
              currentIndex === images.length - 1 ? 0 : currentIndex + 1
            )
          }
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/70 px-3 py-2 rounded-full opacity-0 group-hover:opacity-100 transition hover:bg-white"
        >
          ▶
        </button>

        {/* 🔘 DOTS */}
        <div className="absolute bottom-4 w-full flex justify-center gap-2">
          {images.map((_, i) => (
            <div
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-3 w-3 rounded-full cursor-pointer ${
                i === currentIndex ? "bg-red-500" : "bg-white"
              }`}
            ></div>
          ))}
        </div>

      </div>

      {/* 🎯 SERVICES */}
      <div className="py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-10 text-purple-700">
          Our Services
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            "🎥 Film Production",
            "📺 Ad Films",
            "🎵 Music Videos",
            "🏢 Corporate Shoots",
          ].map((service, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-2xl shadow-lg hover:scale-105 hover:bg-yellow-100 transition"
            >
              <h3 className="font-bold text-lg">{service}</h3>
            </div>
          ))}
        </div>
      </div>

      {/* ⭐ CTA */}
      <div className="text-center py-16">
        <h2 className="text-3xl font-bold mb-4 text-indigo-700">
          Let’s Create Something Amazing Together
        </h2>
        <button className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition">
          Contact GYAN Production House
        </button>
      </div>

    </div>
  );
}