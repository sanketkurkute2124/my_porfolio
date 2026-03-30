import React, { useState } from "react";

function Contact({ darkMode }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch(
      "https://script.google.com/macros/s/AKfycbwKldUVbKTQ1IWhqcGUvq5s_wCCX-Uuk9XnRDxgateNTIOfZeYhmQjUt0KCrdjK1C8asg/exec",
      {
        method: "POST",
        body: JSON.stringify(formData)
      }
    );

    alert("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      className={`py-20 ${darkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-black"}`}
    >
      <div className="max-w-4xl mx-auto px-6">
        <h3 className="text-3xl font-bold mb-8 text-center">
          Contact Me
        </h3>

        <form
          onSubmit={handleSubmit}
          className={`rounded-2xl shadow-lg p-8 space-y-6
          ${darkMode ? "bg-gray-800" : "bg-white"}`}
        >
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Name"
            className={`w-full border px-4 py-3 rounded-lg
            ${darkMode ? "bg-gray-700 text-white border-gray-600" : ""}`}
            required
          />

          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            className={`w-full border px-4 py-3 rounded-lg
            ${darkMode ? "bg-gray-700 text-white border-gray-600" : ""}`}
            required
          />

          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Message"
            rows="4"
            className={`w-full border px-4 py-3 rounded-lg
            ${darkMode ? "bg-gray-700 text-white border-gray-600" : ""}`}
            required
          />

          <button
            type="submit"
            className="bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;