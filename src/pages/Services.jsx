import { Link } from "react-router-dom";

export default function Services() {
  const services = [
    {
      title: "Film Production",
      desc: "End-to-end movie production with cinematic storytelling and high-quality visuals.",
      icon: "🎥",
    },
    {
      title: "Ad Films",
      desc: "Creative advertisement films that connect brands with audiences.",
      icon: "📺",
    },
    {
      title: "Music Videos",
      desc: "Stylish and engaging music video production with modern visuals.",
      icon: "🎵",
    },
    {
      title: "Corporate Shoots",
      desc: "Professional corporate videos to showcase your business.",
      icon: "🏢",
    },
    {
      title: "OTT Content",
      desc: "Web series and OTT-ready content production.",
      icon: "📱",
    },
    {
      title: "Event Coverage",
      desc: "Capture every moment with cinematic event coverage.",
      icon: "🎉",
    },
  ];

  return (
    <div className="bg-gradient-to-br from-yellow-100 via-pink-100 to-blue-100 min-h-screen text-gray-800">

      {/* 🎬 HERO */}
      <div className="text-center py-16 px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-indigo-700 mb-4">
          Our Services
        </h1>
        <p className="text-lg text-gray-600">
          We offer complete media & production solutions 🎬
        </p>
      </div>

      {/* 🎯 SERVICES GRID */}
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8 pb-16">

        {services.map((service, i) => (
          <div
            key={i}
            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 transition duration-300"
          >
            <div className="text-4xl mb-4">{service.icon}</div>
            <h2 className="text-xl font-bold mb-2 text-indigo-600">
              {service.title}
            </h2>
            <p className="text-gray-600">{service.desc}</p>
          </div>
        ))}

      </div>

      {/* 🎥 FEATURE SECTION */}
      <div className="max-w-6xl mx-auto px-6 pb-16 grid md:grid-cols-2 gap-10 items-center">

        <img
          src="https://images.unsplash.com/photo-1517602302552-471fe67acf66?auto=format&fit=crop&w=800&q=80"
          alt="production"
          className="rounded-2xl shadow-lg hover:scale-105 transition"
        />

        <div>
          <h2 className="text-3xl font-bold mb-4 text-pink-600">
            Why Choose Us? 🎬
          </h2>
          <p className="text-gray-600 mb-4">
            At GYAN Production House, we combine creativity, technology, and
            storytelling to deliver outstanding visual content.
          </p>
          <ul className="space-y-2 text-gray-700">
            <li>✔ High-quality cinematic production</li>
            <li>✔ Experienced creative team</li>
            <li>✔ Modern equipment & technology</li>
            <li>✔ Client-focused approach</li>
          </ul>
        </div>

      </div>

      {/* ⭐ CTA */}
      <div className="text-center pb-16">
        <h2 className="text-3xl font-bold mb-4 text-indigo-700">
          Ready to start your project?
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