import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-brand-700 text-white py-10 mt-20">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">
        {/* Columna 1 */}
        <div>
          <h3 className="text-xl font-bold mb-3">Alpha Travel Management S.L.</h3>
          <p className="text-sm text-gray-200 leading-relaxed">
            Agencia de viajes corporativos y organización de eventos con sede en Madrid.
            Soluciones personalizadas, atención profesional y máxima eficiencia.
          </p>
        </div>

        {/* Columna 2 */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Enlaces rápidos</h3>
          <ul className="space-y-2 text-sm text-gray-200">
            <li>
              <Link href="/" className="hover:text-white transition">
                Inicio
              </Link>
            </li>
            <li>
              <a href="/#sobre" className="hover:text-white transition">
                Sobre Nosotros
              </a>
            </li>
            <li>
              <Link href="/legal" className="hover:text-white transition">
                Aviso Legal
              </Link>
            </li>
          </ul>
        </div>

        {/* Columna 3 */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Contacto</h3>
          <ul className="text-sm text-gray-200 space-y-2">
            <li>Calle Barcelona, 12</li>
            <li>28937 Móstoles (Madrid), España</li>
            <li>
              <a
                href="mailto:info@alphatravel.es"
                className="hover:text-white transition"
              >
                info@alphatravel.es
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/20 mt-10 pt-6 text-center text-sm text-gray-300">
        © {new Date().getFullYear()} Alpha Travel Management S.L. · Todos los derechos reservados
      </div>
    </footer>
  );
}
