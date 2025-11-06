import Card from "../components/Card";

export default function Services() {
  return (
    <section id="servicios" className="py-20 bg-white dark:bg-gray-800 text-center">
      <h2 className="text-4xl font-bold mb-10 dark:text-white">Nuestros Servicios</h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        <Card icon="⚙️" title="Automatización" description="Optimiza tus procesos con flujos de trabajo inteligentes." />
        <Card icon="📊" title="Analítica" description="Obtén reportes detallados para mejorar tus decisiones." />
        <Card icon="💬" title="Soporte AI" description="Atiende a tus clientes 24/7 con chatbots inteligentes." />
      </div>
    </section>
  );
}
