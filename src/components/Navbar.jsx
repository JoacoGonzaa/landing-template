import { useState, useEffect } from "react";
import Button from "./Button";

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white dark:bg-gray-900 shadow-md z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">
          Aruanda la Papeleria
        </h1>

        <div className="space-x-6">
          <a href="#inicio" className="hover:text-blue-600 dark:hover:text-blue-400">Inicio</a>
          <a href="#servicios" className="hover:text-blue-600 dark:hover:text-blue-400">Servicios</a>
          <a href="#contacto" className="hover:text-blue-600 dark:hover:text-blue-400">Contacto</a>
          <Button onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀️" : "🌙"}
          </Button>
        </div>
      </div>
    </nav>
  );
}
