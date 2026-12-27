const SERVICIOS = [
    ['Sistemas para el día a día', 'Paneles, bandejas y gestión interna, hechos para la forma en que ya trabajan.'],
    ['Menos carga a mano', 'Leer facturas, cargar pedidos o armar reportes. El sistema prepara el trabajo y tu equipo lo revisa.'],
    ['Respuestas desde tus documentos', 'Tu equipo pregunta en palabras comunes y el sistema le responde, con el archivo de donde salió el dato.'],
    ['Conexión con lo que ya usás', 'Planillas, mail y otros sistemas unidos, para no cargar dos veces lo mismo.'],
];

export default function Services() {
    return (
        <section id="que-construyo" className="max-w-6xl mx-auto px-5 lg:px-8 py-16 lg:py-24">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.02em] mb-8 lg:mb-12">Qué puedo construir</h2>
            <dl>
                {SERVICIOS.map(([titulo, texto]) => (
                    <div key={titulo} className="grid lg:grid-cols-2 gap-2 lg:gap-16 py-6 lg:py-8 border-t border-linea">
                        <dt className="text-2xl sm:text-3xl font-bold tracking-[-0.015em]">{titulo}</dt>
                        <dd className="text-lg leading-relaxed text-tenue max-w-[56ch]">{texto}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
