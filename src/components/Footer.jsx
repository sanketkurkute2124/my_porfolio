import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 py-6 text-center text-gray-700 dark:text-gray-300">
      Developed by <span className="font-semibold text-blue-600">Sanket</span> 💻 &copy; {new Date().getFullYear()}
    </footer>
  );
}

export default Footer;