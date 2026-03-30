import React from "react";
import profileImg from "../assets/profile.jpeg";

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

export default Hero;