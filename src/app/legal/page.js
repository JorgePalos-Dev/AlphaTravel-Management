import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Aviso Legal | Alpha Travel Management S.L.",
  description:
    "Aviso legal, política de privacidad y condiciones de uso del sitio web de Alpha Travel Management S.L.",
};

export default function LegalPage() {
  return (
    <main className="bg-white text-gray-800">
      <Header />

      <section className="max-w-4xl mx-auto px-6 md:px-10 py-24 leading-relaxed">
        <h1 className="text-3xl md:text-4xl font-bold text-brand-700 mb-8 text-center">
          Aviso Legal y Política de Privacidad
        </h1>

        <div className="space-y-6 text-justify text-gray-700">
          <p>
            En cumplimiento de lo dispuesto en la Ley 34/2002, de 11 de julio, de
            Servicios de la Sociedad de la Información y de Comercio Electrónico
            (LSSI-CE), así como en el Reglamento (UE) 2016/679 del Parlamento
            Europeo y del Consejo (RGPD), se informa a los usuarios de los
            siguientes datos identificativos:
          </p>

          <ul className="list-disc list-inside space-y-1 pl-4">
            <li>
              <strong>Titular:</strong> Alpha Travel Management S.L.
            </li>
            <li>
              <strong>CIF:</strong> B56542459
            </li>
            <li>
              <strong>Domicilio:</strong> Calle Barcelona, 12 – 28937 Móstoles
              (Madrid), España.
            </li>
            <li>
              <strong>Email:</strong>{" "}
              <a
                href="mailto:info@alphatravel.es"
                className="text-brand-700 hover:underline"
              >
                info@alphatravel.es
              </a>
            </li>
            <li>
              <strong>Actividad:</strong> Agencia de viajes, organización de
              eventos y servicios complementarios.
            </li>
          </ul>

          {[
            {
              title: "1. Condiciones de uso",
              text: `El acceso a este sitio web atribuye la condición de usuario e implica la aceptación de las presentes condiciones. El usuario se compromete a hacer un uso adecuado del contenido y servicios, absteniéndose de realizar actividades ilícitas o contrarias a la buena fe.`,
            },
            {
              title: "2. Propiedad intelectual",
              text: `Todos los contenidos del sitio web (textos, imágenes, logotipos, marcas, diseño, código fuente, etc.) son propiedad de Alpha Travel Management S.L. o de terceros que han autorizado su uso.`,
            },
            {
              title: "3. Protección de datos personales",
              text: `Alpha Travel Management S.L. cumple con el RGPD y la LOPDGDD. Los datos personales recabados mediante el formulario se tratarán exclusivamente para atender consultas o solicitudes. Los usuarios pueden ejercer sus derechos escribiendo a info@alphatravel.es.`,
            },
            {
              title: "4. Limitación de responsabilidad",
              text: `Alpha Travel Management S.L. no se hace responsable del uso inadecuado de los contenidos del sitio ni de daños derivados del acceso o uso de la información.`,
            },
            {
              title: "5. Política de cookies",
              text: `Este sitio utiliza solo cookies técnicas necesarias para su funcionamiento. No se instalan cookies de análisis o publicidad sin consentimiento del usuario.`,
            },
            {
              title: "6. Legislación aplicable",
              text: `Las presentes condiciones se rigen por la legislación española. Para la resolución de conflictos, las partes se someten a los Juzgados y Tribunales de Madrid.`,
            },
          ].map((sec) => (
            <div key={sec.title}>
              <h2 className="text-2xl font-semibold text-brand-700 mt-10 mb-2">
                {sec.title}
              </h2>
              <p>{sec.text}</p>
            </div>
          ))}

          <p className="text-sm text-gray-500 mt-12 text-center">
            Última actualización: Octubre 2025 · © Alpha Travel Management S.L.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
