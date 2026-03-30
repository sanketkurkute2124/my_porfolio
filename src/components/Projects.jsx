import React from "react";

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

export default Projects;