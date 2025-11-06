export default function Card({ icon, title, description }) {
  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-md text-center hover:scale-105 transition">
      <div className="text-4xl mb-3">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 dark:text-gray-300">{description}</p>
    </div>
  );
}
