import React, { useState } from "react";

function Navbar({ toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false); // Close menu on click
  };

  return (
    <nav className="fixed top-0 w-full bg-white/70 dark:bg-gray-900/80 backdrop-blur shadow-sm z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        {/* Logo / Brand */}
        <div className="text-2xl font-bold text-blue-600 cursor-pointer" onClick={() => scrollToSection("home")}>
          Sanket
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 font-medium text-gray-900 dark:text-gray-100">
          <li onClick={() => scrollToSection("home")} className="cursor-pointer hover:text-blue-600">Home</li>
          <li onClick={() => scrollToSection("about")} className="cursor-pointer hover:text-blue-600">About</li>
          <li onClick={() => scrollToSection("projects")} className="cursor-pointer hover:text-blue-600">Projects</li>
          <li onClick={() => scrollToSection("contact")} className="cursor-pointer hover:text-blue-600">Contact</li>
        </ul>

        {/* Right Side Buttons */}
        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white transition hover:bg-gray-300 dark:hover:bg-gray-700"
          >
            🌙 / ☀️
          </button>

          {/* Hamburger Menu (Mobile) */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-2xl text-gray-900 dark:text-white"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 shadow-lg">
          <ul className="flex flex-col gap-4 p-6 font-medium text-gray-900 dark:text-gray-100">
            <li onClick={() => scrollToSection("home")} className="cursor-pointer hover:text-blue-600">Home</li>
            <li onClick={() => scrollToSection("about")} className="cursor-pointer hover:text-blue-600">About</li>
            <li onClick={() => scrollToSection("projects")} className="cursor-pointer hover:text-blue-600">Projects</li>
            <li onClick={() => scrollToSection("contact")} className="cursor-pointer hover:text-blue-600">Contact</li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;