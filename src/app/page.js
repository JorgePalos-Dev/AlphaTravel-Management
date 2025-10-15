"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
  const [isSent, setIsSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const form = e.target;
    const data = new FormData(form);

    try {
      const res = await fetch("https://formspree.io/f/mnngbeaz", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setIsSent(true);
        form.reset();
      } else {
        alert("Hubo un problema al enviar el mensaje. Inténtalo de nuevo.");
      }
    } catch (error) {
      alert("Error de conexión. Inténtalo más tarde.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="bg-white text-gray-800">
      <Header />

      {/* HERO CON VIDEO DE FONDO */}
      <section
        id="inicio"
        className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden"
      >
        {/* Video de fondo */}
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          src="/images/inicial.mp4"
          autoPlay
          loop
          muted
          playsInline
        ></video>

        {/* Capa oscura para contraste */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Contenido del Hero */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center text-white px-6">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 drop-shadow-lg animate-fade-in">
            Tu viaje de empresa comienza aquí
          </h1>
          <p className="max-w-2xl text-lg md:text-xl text-gray-100 mb-8 animate-fade-in">
            En Alpha Travel Management S.L. organizamos tus viajes corporativos,
            eventos y experiencias a medida, cuidando cada detalle para que tú solo
            disfrutes del destino.
          </p>
          <a
            href="#sobre"
            className="bg-brand-500 text-white font-semibold px-8 py-3 rounded-xl hover:bg-brand-700 transition shadow-md animate-fade-in"
          >
            Conócenos
          </a>
        </div>
      </section>

      {/* SOBRE NOSOTROS */}
      <section
        id="sobre"
        className="scroll-mt-28 py-24 px-6 bg-gray-50 text-center"
      >
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-brand-700 mb-6">
            Sobre Nosotros
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-10">
            Alpha Travel Management S.L. es una agencia madrileña fundada en 2017,
            especializada en la gestión integral de{" "}
            <strong>viajes corporativos</strong>,{" "}
            <strong>eventos empresariales</strong> y{" "}
            <strong>experiencias personalizadas</strong>.  
            Ofrecemos un servicio cercano, transparente y adaptado a las
            necesidades de cada cliente.
          </p>

          <div className="grid md:grid-cols-4 gap-8 text-left">
            {[
              {
                title: "Viajes corporativos",
                desc: "Gestión de vuelos, alojamiento y transporte bajo políticas personalizadas.",
              },
              {
                title: "Eventos y congresos",
                desc: "Organización de conferencias, incentivos y ferias internacionales.",
              },
              {
                title: "Experiencias únicas",
                desc: "Viajes a destinos exclusivos para equipos y directivos.",
              },
              {
                title: "Gestión eficiente",
                desc: "Optimización de costes y reportes detallados de cada desplazamiento.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-6 bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition"
              >
                <h3 className="font-semibold text-brand-700 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DESTINOS */}
      <section id="destinos" className="py-20 px-6 bg-white text-center">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-brand-700 mb-12 animate-fade-up">
            Destinos destacados
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "París, Francia", img: "/images/destinos/paris.png" },
              { name: "Roma, Italia", img: "/images/destinos/roma.png" },
              { name: "Nueva York, EE.UU.", img: "/images/destinos/ny.png" },
              { name: "Londres, Reino Unido", img: "/images/destinos/londres.png" },
              { name: "Tokio, Japón", img: "/images/destinos/tokyo.png" },
              { name: "Dubái, Emiratos Árabes", img: "/images/destinos/dubai.png" },
            ].map((d, i) => (
              <div
                key={d.name}
                style={{ animationDelay: `${i * 0.1}s` }}
                className="relative rounded-2xl overflow-hidden group shadow-md hover:shadow-xl transition animate-fade-up"
              >
                <img
                  src={d.img}
                  alt={d.name}
                  className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                  <span className="text-white font-semibold text-lg">{d.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
</section>


      {/* FORMULARIO DE CONTACTO */}
      <section
        id="contacto"
        className="py-24 px-6 bg-gray-50 text-center border-t border-gray-200"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-brand-700 mb-8">
            Contacta con nosotros
          </h2>
          <p className="text-gray-700 mb-10">
            Cuéntanos qué tipo de viaje o evento necesitas. Nuestro equipo te
            responderá lo antes posible.
          </p>

          {!isSent ? (
            <form
              onSubmit={handleSubmit}
              className="bg-white p-8 rounded-2xl shadow-md"
            >
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <input
                  type="text"
                  name="name"
                  placeholder="Nombre"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Correo electrónico"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none"
                />
              </div>
              <textarea
                name="message"
                rows="4"
                placeholder="Mensaje"
                required
                className="w-full mb-6 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none"
              ></textarea>

              <button
                type="submit"
                disabled={isLoading}
                className={`bg-brand-500 text-white font-semibold px-8 py-3 rounded-lg transition ${
                  isLoading
                    ? "opacity-50 cursor-not-allowed"
                    : "hover:bg-brand-700"
                }`}
              >
                {isLoading ? "Enviando..." : "Enviar mensaje"}
              </button>
            </form>
          ) : (
            <div className="bg-green-50 border border-green-200 p-8 rounded-2xl shadow-md">
              <h3 className="text-2xl font-semibold text-brand-700 mb-3">
                ¡Gracias por tu mensaje!
              </h3>
              <p className="text-gray-700">
                Hemos recibido tu solicitud correctamente y te responderemos en
                breve.
              </p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
