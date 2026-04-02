import { useState } from "react";
import { Link } from "react-router-dom";

export default function Portfolio() {
  const [filter, setFilter] = useState("All");

  const projects = [
    {
      title: "Cinematic Film",
      category: "Film",
      img: "https://images.unsplash.com/photo-1517602302552-471fe67acf66?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Brand Advertisement",
      category: "Ads",
      img: "https://images.unsplash.com/photo-1497032205916-ac775f0649ae?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Music Video",
      category: "Music",
      img: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Corporate Shoot",
      category: "Ads",
      img: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Web Series",
      category: "Film",
      img: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Live Event",
      category: "Music",
      img: "https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=800&q=80",
    },
  ];

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <div className="bg-gradient-to-br from-purple-100 via-pink-100 to-yellow-100 min-h-screen text-gray-800">

      {/* 🎬 HERO */}
      <div className="text-center py-16 px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-indigo-700 mb-4">
          Our Portfolio 🎬
        </h1>
        <p className="text-lg text-gray-600">
          Explore our cinematic work and creative projects
        </p>
      </div>

      {/* 🎯 FILTER BUTTONS */}
      <div className="flex justify-center gap-4 mb-10 flex-wrap">
        {["All", "Film", "Ads", "Music"].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-5 py-2 rounded-full font-medium transition ${
              filter === cat
                ? "bg-indigo-600 text-white"
                : "bg-white text-gray-700 hover:bg-indigo-100"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 🎥 PROJECT GRID */}
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8 pb-16">

        {filteredProjects.map((project, i) => (
          <div
            key={i}
            className="relative group overflow-hidden rounded-2xl shadow-lg cursor-pointer"
          >
            {/* IMAGE */}
            <img
              src={project.img}
              alt={project.title}
              className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
            />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex flex-col justify-center items-center text-white">
              <h2 className="text-xl font-bold">{project.title}</h2>
              <p className="text-sm">{project.category}</p>
            </div>
          </div>
        ))}

      </div>

      {/* ⭐ CTA */}
      <div className="text-center pb-16">
        <h2 className="text-3xl font-bold mb-4 text-indigo-700">
          Want to work with us?
        </h2>

        <Link
          to="/contact"
          className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition"
        >
          Contact Us 🎥
        </Link>
      </div>

    </div>
  );
}