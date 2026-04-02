import logo from "../assets/images/logo.png";

export default function About() {
  return (
    <div className="bg-gradient-to-br from-blue-100 via-pink-100 to-yellow-100 text-gray-800">

      {/* 🎬 HERO */}
      <div className="text-center py-16 px-4">
        <img
          src={logo}
          alt="GYAN Logo"
          className="w-24 mx-auto mb-4 drop-shadow-lg"
        />

        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-indigo-700">
          About GYAN Production House
        </h1>

        <p className="max-w-2xl mx-auto text-lg text-gray-600">
          We are a creative film production company dedicated to crafting
          cinematic stories, advertisements, and digital content that inspire
          and engage audiences.
        </p>
      </div>

      {/* 🎥 STORY SECTION */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10 items-center">
        
        <img
          src="https://images.unsplash.com/photo-1497032205916-ac775f0649ae?auto=format&fit=crop&w=800&q=80"
          alt="story"
          className="rounded-2xl shadow-lg hover:scale-105 transition"
        />

        <div>
          <h2 className="text-3xl font-bold mb-4 text-pink-600">
            Our Story 🎬
          </h2>
          <p className="text-gray-600 mb-4">
            GYAN Production House was founded with a passion for storytelling
            and visual creativity. From small beginnings to large-scale
            productions, we aim to bring ideas to life through high-quality
            visuals.
          </p>
          <p className="text-gray-600">
            Our team works across films, advertisements, music videos, and OTT
            content, delivering impactful stories that connect with audiences.
          </p>
        </div>
      </div>

      {/* 🎯 MISSION & VISION */}
      <div className="py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-10 text-purple-700">
          Our Mission & Vision
        </h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:scale-105 transition">
            <h3 className="text-xl font-bold mb-3 text-indigo-600">
              🎯 Mission
            </h3>
            <p className="text-gray-600">
              To create high-quality cinematic content that tells meaningful
              stories and connects with audiences globally.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:scale-105 transition">
            <h3 className="text-xl font-bold mb-3 text-pink-600">
              👁 Vision
            </h3>
            <p className="text-gray-600">
              To become one of India’s leading production houses known for
              innovation, creativity, and storytelling excellence.
            </p>
          </div>

        </div>
      </div>

      {/* 👥 TEAM */}
      <div className="py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-10 text-indigo-700">
          Our Team
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          
          {[
            { name: "Director", img: "https://images.unsplash.com/photo-1527980965255-d3b416303d12" },
            { name: "Cinematographer", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e" },
            { name: "Editor", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330" },
          ].map((member, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-lg p-6 hover:scale-105 transition"
            >
              <img
                src={`${member.img}?auto=format&fit=crop&w=400&q=80`}
                alt={member.name}
                className="w-32 h-32 mx-auto rounded-full mb-4 object-cover"
              />
              <h3 className="font-bold text-lg">{member.name}</h3>
            </div>
          ))}

        </div>
      </div>

    </div>
  );
}