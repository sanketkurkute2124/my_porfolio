import React from "react";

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

export default Skills;