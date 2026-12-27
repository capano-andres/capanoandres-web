const SERVICIOS = [
    ['Menos carga a mano', 'Leer facturas, cargar pedidos o armar reportes. El sistema prepara el trabajo y tu equipo lo revisa.'],
    ['Asistentes que conocen tu empresa', 'Tu equipo pregunta en palabras comunes y recibe la respuesta desde tus documentos, con el archivo de donde salió.'],
    ['Aplicaciones para el día a día', 'Paneles, bandejas y gestión interna, hechos para la forma en que ya trabajan.'],
    ['Conexión con lo que ya usás', 'Planillas, mail y otros sistemas unidos, para no cargar dos veces lo mismo.'],
];
const MENSAJES = [
    ['Ferretería Norte', '¿Me pasás la factura de marzo?', '1 h 36'],
    ['Panadería Sol', 'Hola, ¿está listo el recibo?', '35 min'],
    ['Transportes Delta', 'Te lo mandamos hoy a la tarde.', 'Al día'],
];

export default function Services() {
    return (
        <>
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

            <section className="bg-[#0f1a24] text-white">
                <div className="max-w-6xl mx-auto px-5 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                    <div>
                        <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] mb-5">Hoy estoy construyendo Panel de Mensajes</h2>
                        <p className="text-lg leading-relaxed text-white/80 max-w-[52ch]">
                            Una bandeja compartida para que un equipo vea y responda, desde un solo lugar, lo que recibe en WhatsApp Business. Marca cuánto hace que espera cada cliente.
                        </p>
                    </div>
                    <figure>
                        <ul className="rounded-lg border border-white/25 divide-y divide-white/20">
                            {MENSAJES.map(([quien, texto, espera]) => (
                                <li key={quien} className="flex items-center justify-between gap-4 px-4 sm:px-5 py-4">
                                    <div className="min-w-0">
                                        <p className="font-semibold truncate">{quien}</p>
                                        <p className="text-white/75 truncate">{texto}</p>
                                    </div>
                                    <span className={`shrink-0 font-semibold ${espera === 'Al día' ? 'text-white/75' : 'rounded px-2 py-1 bg-[#f0c010] text-[#14241e]'}`}>{espera}</span>
                                </li>
                            ))}
                        </ul>
                        <figcaption className="mt-3 text-sm text-white/75">Ilustración con datos inventados.</figcaption>
                    </figure>
                </div>
            </section>
        </>
    );
}
