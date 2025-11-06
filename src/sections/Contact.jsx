import { useState } from "react";
import Input from "../components/Input";
import Button from "../components/Button";

export default function Contact() {
  const [form, setForm] = useState({ nombre: "", correo: "", mensaje: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.nombre || !form.correo || !form.mensaje) {
      alert("Por favor completa todos los campos");
      return;
    }
    alert("Mensaje enviado");
    setForm({ nombre: "", correo: "", mensaje: "" });
  };

  return (
    <section id="contacto" className="py-20 bg-gray-50 dark:bg-gray-900 px-4">
      <h2 className="text-4xl font-bold text-center mb-10 dark:text-white">Contáctanos</h2>

      <form
        onSubmit={handleSubmit}
        className="max-w-lg mx-auto bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg"
      >
        <Input label="Nombre" name="nombre" value={form.nombre} onChange={handleChange} />
        <Input label="Correo" name="correo" type="email" value={form.correo} onChange={handleChange} />
        <div className="flex flex-col mb-4">
          <label className="mb-1 font-medium">Mensaje</label>
          <textarea
            name="mensaje"
            value={form.mensaje}
            onChange={handleChange}
            className="p-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
            rows="4"
          />
        </div>
        <Button className="w-full">Enviar</Button>
      </form>
    </section>
  );
}
