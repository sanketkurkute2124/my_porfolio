
import React, { useState, useEffect } from "react";
import profileImg from "./assets/profile.jpeg";

/* ================= NAVBAR ================= */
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

/* ================= HERO ================= */
function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-24
                 bg-gradient-to-br from-blue-50 to-white
                 dark:from-gray-900 dark:to-gray-800"
    >
      <div className="max-w-6xl mx-auto px-6 grid
                      grid-cols-1 md:grid-cols-2 gap-10 items-center">

        {/* TEXT PART */}
        <div>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4
                         text-gray-900 dark:text-white">
            Hi, I'm <span className="text-blue-600">Sanket</span>
          </h2>

          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300">
            .NET & React Developer building modern web applications
          </p>
        </div>

        {/* IMAGE PART */}
        <div className="flex justify-center">
          <div
            className="
              w-full max-w-xs sm:max-w-sm md:max-w-md
              aspect-square
              rounded-3xl
              overflow-hidden
              bg-white dark:bg-gray-900
              shadow-2xl
              border border-blue-200 dark:border-blue-800
              hover:scale-105
              transition duration-500
            "
          >
            <img
              src={profileImg} // replace with your image
              alt="Sanket"
              className="w-full h-full object-contain p-4"
            />
          </div>
        </div>

      </div>
    </section>
  );
}


/* ================= ABOUT SECTION ================= */
function About() {
  const [openCard, setOpenCard] = useState(null);

  const toggleCard = (card) => {
    setOpenCard(openCard === card ? null : card);
  };

  return (
    <section
      id="about"
      className="py-24 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <h3 className="text-4xl font-extrabold text-gray-900 dark:text-white">
            About <span className="text-blue-600">Me</span>
          </h3>
          <div className="mx-auto w-20 h-1 bg-blue-600 rounded-full mt-4"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* LEFT CONTENT */}
          <div className="space-y-5 text-lg text-gray-600 dark:text-gray-300">
            <p>
              I am a passionate{" "}
              <span className="font-semibold text-gray-900 dark:text-white">
                Software Developer
              </span>{" "}
              with hands-on experience in building scalable and user-friendly web applications.
            </p>
            <p>
              I work mainly with <strong>ASP.NET MVC</strong>, <strong>Web API</strong>,
              <strong> SQL Server</strong>, and <strong>React.js</strong>. I enjoy converting ideas into clean, functional, and responsive UI.
            </p>
            <p>
              I believe in continuous learning and always focus on improving code quality, performance, and user experience.
            </p>
          </div>

          {/* RIGHT CARDS */}
          <div className="space-y-6">
            {/* EXPERIENCE */}
            <div
              onClick={() => toggleCard("experience")}
              className={`cursor-pointer rounded-2xl p-6 transition-all duration-500
                ${
                  openCard === "experience"
                    ? "bg-gradient-to-br from-emerald-400 to-green-400 text-white shadow-2xl scale-[1.02]"
                    : "bg-white dark:bg-gray-900 shadow text-gray-900 dark:text-white hover:bg-gradient-to-br hover:from-emerald-100 hover:to-green-100 dark:hover:from-emerald-900/20 dark:hover:to-green-900/20 hover:-translate-y-1 hover:shadow-xl"
                }`}
            >
              <h4 className="text-2xl font-semibold mb-2">💼 Experience</h4>
              {openCard === "experience" && (
                <div className="mt-4 space-y-4">
                  <div>
                    <h5 className="font-semibold">Software Developer Trainee</h5>
                    <p className="text-sm opacity-80">Smartnet Software Pvt Ltd | Aug 2024 – Present</p>
                    <ul className="list-disc ml-5 mt-2 space-y-1">
                      <li>Bug fixing & debugging</li>
                      <li>Agile development cycles</li>
                      <li>Database & UI development</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-semibold">Web Developer Intern</h5>
                    <p className="text-sm opacity-80">Feb 2024 – Aug 2024</p>
                    <ul className="list-disc ml-5 mt-2 space-y-1">
                      <li>Responsive websites</li>
                      <li>REST API integration</li>
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* EDUCATION */}
            <div
              onClick={() => toggleCard("education")}
              className={`cursor-pointer rounded-2xl p-6 transition-all duration-500
                ${
                  openCard === "education"
                    ? "bg-gradient-to-br from-purple-500 to-pink-400 text-white shadow-2xl scale-[1.02]"
                    : "bg-white dark:bg-gray-900 shadow text-gray-900 dark:text-white hover:bg-gradient-to-br hover:from-purple-100 hover:to-pink-100 dark:hover:from-purple-900/20 dark:hover:to-pink-900/20 hover:-translate-y-1 hover:shadow-xl"
                }`}
            >
              <h4 className="text-2xl font-semibold mb-2">🎓 Education</h4>
              {openCard === "education" && (
                <div className="mt-4 space-y-4">
                  <div>
                    <h5 className="font-semibold">Master of Computer Science</h5>
                    <p className="text-sm opacity-80">Pune University | 2019 – 2021</p>
                    <p>Final Grade: <strong>79.35%</strong></p>
                  </div>
                  <div>
                    <h5 className="font-semibold">Bachelor of Computer Science</h5>
                    <p className="text-sm opacity-80">Pune University | 2015 – 2018</p>
                    <p>Final Grade: <strong>75.84%</strong></p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= SKILLS ================= */
function Skills() {
  const skills = ["C#", "ASP.NET MVC", "Web API", "SQL Server", "React", "JavaScript","HTML", "CSS", "Git"];

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-3xl font-bold mb-10 text-gray-900 dark:text-white text-center">
          Skills
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <div
              key={skill}
              className={`
                relative
                rounded-xl
                p-6
                text-center
                font-semibold
                text-gray-900 dark:text-white
                shadow-lg
                overflow-hidden
                transform transition-all duration-500
                hover:scale-105 hover:shadow-2xl
                ${
                  // Assign different hover colors using index
                  index % 6 === 0
                    ? "hover:bg-gradient-to-r hover:from-blue-400 hover:to-purple-400 dark:hover:from-blue-700 dark:hover:to-purple-700"
                    : index % 6 === 1
                    ? "hover:bg-gradient-to-r hover:from-green-300 hover:to-blue-300 dark:hover:from-green-700 dark:hover:to-blue-700"
                    : index % 6 === 2
                    ? "hover:bg-gradient-to-r hover:from-pink-300 hover:to-red-300 dark:hover:from-pink-600 dark:hover:to-red-600"
                    : index % 6 === 3
                    ? "hover:bg-gradient-to-r hover:from-yellow-200 hover:to-orange-300 dark:hover:from-yellow-600 dark:hover:to-orange-600"
                    : index % 6 === 4
                    ? "hover:bg-gradient-to-r hover:from-indigo-300 hover:to-purple-300 dark:hover:from-indigo-700 dark:hover:to-purple-700"
                    : "hover:bg-gradient-to-r hover:from-teal-300 hover:to-cyan-300 dark:hover:from-teal-600 dark:hover:to-cyan-600"
                }
              `}
            >
              <span className="relative z-10">{skill}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


/* ================= PROJECTS ================= */
function Projects() {
  const projectList = [
    {
      title: "Hotel Management System",
      description: "Full-stack project using React & .NET",
      url: "https://hotel-management.example.com"
    },
    {
      title: "Library Management System",
      description: "Full-stack project using React & .NET",
      url: "https://library-management.example.com"
    },
    {
      title: "Ecommerce Application",
      description: "Full-stack project using React & .NET",
      url: "https://ecommerce-example.example.com"
    },
    {
      title: "Portfolio Website",
      description: "Personal portfolio showcase",
      url: "https://your-portfolio-url.com" // update with your real portfolio URL
    },
    {
      title: "Task Management App",
      description: "Task management app built with React & .NET",
      url: "https://task-manager-nu-silk.vercel.app/"
    },
    {
      title: "Weather Forecast App",
      description: "Weather app consuming API data",
      url: "https://weather-forecast.example.com"
    },
    {
      title: "Complete Crud App",
      description: "Complete crud  app consuming API data",
      url: "https://complete-crud-app-iynu-8mv88s7p3-sankets-projects-f0cbb597.vercel.app/"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-3xl font-bold mb-10 text-gray-900 dark:text-white text-center">
          Projects
        </h3>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectList.map((project, index) => (
            <div
              key={project.title}
              className={`
                relative
                rounded-2xl
                p-6
                shadow-lg
                bg-white dark:bg-gray-800
                text-gray-900 dark:text-white
                transform transition-all duration-500
                hover:scale-105 hover:shadow-2xl
                overflow-hidden
                ${
                  // Different gradient colors for each card
                  index % 6 === 0
                    ? "hover:bg-gradient-to-r hover:from-blue-400 hover:to-purple-400 dark:hover:from-blue-700 dark:hover:to-purple-700"
                    : index % 6 === 1
                    ? "hover:bg-gradient-to-r hover:from-green-300 hover:to-blue-300 dark:hover:from-green-700 dark:hover:to-blue-700"
                    : index % 6 === 2
                    ? "hover:bg-gradient-to-r hover:from-pink-300 hover:to-red-300 dark:hover:from-pink-600 dark:hover:to-red-600"
                    : index % 6 === 3
                    ? "hover:bg-gradient-to-r hover:from-yellow-200 hover:to-orange-300 dark:hover:from-yellow-600 dark:hover:to-orange-600"
                    : index % 6 === 4
                    ? "hover:bg-gradient-to-r hover:from-indigo-300 hover:to-purple-300 dark:hover:from-indigo-700 dark:hover:to-purple-700"
                    : "hover:bg-gradient-to-r hover:from-teal-300 hover:to-cyan-300 dark:hover:from-teal-600 dark:hover:to-cyan-600"
                }
              `}
            >
              <h4 className="text-xl font-semibold mb-2 relative z-10">{project.title}</h4>
              <p className="text-gray-600 dark:text-gray-300 relative z-10">{project.description}</p>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition relative z-10"
              >
                View Project
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}




/* ================= CONTACT ================= */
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

/* ================= APP ================= */
function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <div className="font-sans">
      <Navbar toggleTheme={() => setDarkMode(!darkMode)} />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact darkMode={darkMode} />
       <Footer />  
    </div>
  );
}
/*-------------------------fotter-----------------------*/
function Footer() {
  return (
   <footer className="bg-gray-100 dark:bg-gray-900 py-6 text-center text-gray-700 dark:text-gray-300">Developed by <span className="font-semibold text-blue-600">Sanket</span> 💻 &copy; {new Date().getFullYear()}</footer>

  );
}

export default App;
