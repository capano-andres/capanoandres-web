import { useState } from 'react';

// Ejemplos con datos inventados y respuestas escritas a mano: acá no hay ningún sistema real detrás.
const CASOS = [
    {
        nombre: 'Un pedido',
        origen: 'Mensaje de un cliente',
        texto: ['Hola! mandame 12 cajas de las de siempre para el jueves, a nombre de Ferretería Norte. gracias'],
        titulo: 'Pedido nuevo',
        campos: [['Cliente', 'Ferretería Norte'], ['Cantidad', '12 cajas'], ['Entrega', 'Jueves']],
        duda: 'Compró dos tipos de caja. ¿Cuál es la de siempre?',
        opciones: ['Caja mediana', 'Caja grande'],
        accion: 'Cargar el pedido',
        listo: (o) => `Pedido cargado: 12 × ${o.toLowerCase()}.`,
    },
    {
        nombre: 'Una factura',
        origen: 'Factura en PDF',
        texto: ['Papelera Sur', 'Factura B 0003-00001284', '40 resmas A4', 'Total: $312.000', 'Vence: 20/03'],
        titulo: 'Gasto nuevo',
        campos: [['Proveedor', 'Papelera Sur'], ['Total', '$312.000'], ['Vence', '20/03']],
        duda: '¿A qué área va este gasto?',
        opciones: ['Administración', 'Ventas'],
        accion: 'Cargar la factura',
        listo: (o) => `Factura cargada en ${o}.`,
    },
    {
        nombre: 'Una consulta',
        origen: 'Mail de un cliente',
        texto: ['Buen día, ¿me pueden mandar el recibo de marzo? Es para Panadería Sol.'],
        titulo: 'Respuesta preparada',
        campos: [['Cliente', 'Panadería Sol'], ['Pide', 'Recibo de marzo'], ['Adjunto', 'recibo-marzo.pdf']],
        duda: '¿Con qué texto lo mandamos?',
        opciones: ['Acá va el recibo.', 'Te lo paso, ¡gracias!'],
        accion: 'Enviar la respuesta',
        listo: () => 'Respuesta enviada con el recibo.',
    },
];

function Caso({ caso }) {
    const [opcion, setOpcion] = useState(null);
    const [listo, setListo] = useState(false);

    return (
        <div className="grid lg:grid-cols-[1fr_1.35fr]">
            <div className="p-5 sm:p-7 bg-[#e4eee9]">
                <h3 className="font-semibold mb-3">{caso.origen}</h3>
                <blockquote className="entra bg-white rounded-md p-4 text-lg leading-relaxed">
                    {caso.texto.map((l) => <p key={l}>{l}</p>)}
                </blockquote>
            </div>

            <div className="p-5 sm:p-7 flex flex-col gap-5 lg:min-h-[24.5rem]">
                <div>
                    <h3 className="font-semibold mb-3">{caso.titulo}</h3>
                    <dl className="text-lg">
                        {caso.campos.map(([nombre, valor], i) => (
                            <div key={nombre} className="entra grid grid-cols-[7rem_1fr] py-1.5 border-b border-linea" style={{ '--orden': i + 1 }}>
                                <dt className="text-tenue">{nombre}</dt>
                                <dd className="font-semibold">{valor}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
                {listo ? (
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
                        <p role="status" className="text-lg font-semibold text-accion">{caso.listo(opcion)}</p>
                        <button type="button" className="min-h-11 underline underline-offset-4 cursor-pointer" onClick={() => { setListo(false); setOpcion(null); }}>Probar de nuevo</button>
                    </div>
                ) : (
                    <>
                        <fieldset className="entra" style={{ '--orden': 4 }}>
                            <legend className="mb-2.5"><strong className="font-semibold">Te pregunta:</strong> {caso.duda}</legend>
                            <div className="flex flex-wrap gap-2.5">
                                {caso.opciones.map((o) => (
                                    <label key={o} className="opcion">
                                        <input type="radio" name="opcion" checked={opcion === o} onChange={() => setOpcion(o)} />
                                        {o}
                                    </label>
                                ))}
                            </div>
                        </fieldset>
                        <button type="button" className="boton mt-auto sm:self-start" disabled={!opcion} onClick={() => setListo(true)}>{caso.accion}</button>
                    </>
                )}
            </div>
        </div>
    );
}

export default function Demo() {
    const [actual, setActual] = useState(0);
    return (
        <div className="bg-white text-tinta rounded-lg overflow-hidden">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 p-4 sm:px-7 border-b border-linea">
                <h2 className="font-semibold text-lg">Probalo: ¿qué te llega hoy?</h2>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Elegir ejemplo">
                    {CASOS.map((c, i) => (
                        <button key={c.nombre} type="button" className="caso" aria-pressed={i === actual} onClick={() => setActual(i)}>{c.nombre}</button>
                    ))}
                </div>
            </div>
            <Caso key={actual} caso={CASOS[actual]} />
            <p className="px-5 sm:px-7 py-3 text-sm text-tenue border-t border-linea">Demostración con datos inventados y respuestas preparadas.</p>
        </div>
    );
}
