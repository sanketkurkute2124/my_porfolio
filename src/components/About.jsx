import React, { useState } from "react";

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

export default About;