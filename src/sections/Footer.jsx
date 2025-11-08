export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-white dark:bg-gray-800 py-6 text-center text-gray-600 dark:text-gray-300">
      © {year} <a href="https://github.com/JoacoGonzaa/landing-template.git" className="text-blue-600 dark:text-blue-400 hover:underline">usuario</a> — Todos los derechos reservados.
    </footer>
  );
}
