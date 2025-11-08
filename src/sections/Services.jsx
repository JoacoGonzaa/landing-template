import Card from "../components/Card";

export default function Services() {
  return (
    <section id="servicios" className="py-20 bg-white dark:bg-gray-800 text-center">
      <h2 className="text-4xl font-bold mb-10 dark:text-white">Nuestros Servicios</h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        <Card icon="📚" title="Libretas" description="Variedades de libretas" />
        <Card icon="✂️" title="Utiles" description="Variedades de utiles" />
        <Card icon="🖨️" title="Impresiones" description="Variedades de impresiones" />
      </div>
    </section>
  );
}


