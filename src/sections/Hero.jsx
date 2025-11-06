import Button from "../components/Button";

export default function Hero() {
  return (
    <section id="inicio" className="min-h-screen flex flex-col justify-center items-center text-center bg-gray-50 dark:bg-gray-900 dark:text-white px-4 pt-20">
      <h1 className="text-5xl sm:text-6xl font-bold mb-4">Impulsa tu negocio con TechFlow</h1>
      <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 max-w-xl">
        La solución todo-en-uno para gestionar tus ventas, marketing y soporte en un solo lugar.
      </p>
      <Button>Comenzar ahora</Button>
    </section>
  );
}
