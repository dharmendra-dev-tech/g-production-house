import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message Sent Successfully 🚀");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="bg-gradient-to-br from-pink-100 via-blue-100 to-yellow-100 min-h-screen">

      {/* 📞 HEADER */}
      <div className="text-center py-16 px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-indigo-700 mb-4">
          Contact Us
        </h1>
        <p className="text-gray-600 text-lg">
          Let’s create something amazing together 🎬
        </p>
      </div>

      {/* 📦 MAIN SECTION */}
      <div className="max-w-6xl mx-auto px-6 pb-16 grid md:grid-cols-2 gap-10">

        {/* 📞 CONTACT INFO */}
        <div className="space-y-6">

          <div className="bg-white p-6 rounded-2xl shadow-lg hover:scale-105 transition">
            <h3 className="text-xl font-bold mb-2 text-pink-600">📍 Address</h3>
            <p className="text-gray-600">India</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg hover:scale-105 transition">
            <h3 className="text-xl font-bold mb-2 text-blue-600">📧 Email</h3>
            <p className="text-gray-600">info@gyanproduction.com</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg hover:scale-105 transition">
            <h3 className="text-xl font-bold mb-2 text-green-600">📞 Phone</h3>
            <p className="text-gray-600">+91 98765 43210</p>
          </div>

        </div>

        {/* 📝 CONTACT FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-2xl shadow-lg space-y-6"
        >

          <h2 className="text-2xl font-bold text-indigo-600 text-center">
            Send a Message
          </h2>

          {/* NAME */}
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
          />

          {/* EMAIL */}
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          {/* MESSAGE */}
          <textarea
            name="message"
            rows="5"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            required
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
          ></textarea>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-pink-500 to-red-500 text-white py-3 rounded-lg font-bold hover:scale-105 transition"
          >
            Send Message 🚀
          </button>

        </form>

      </div>
    </div>
  );
}