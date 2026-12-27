const PASOS = [
    ['Miro cómo trabajan', 'Me mostrás las tareas del día y qué les lleva más tiempo. Esta consulta es gratuita.'],
    ['Te digo qué conviene hacer', 'A veces hace falta un sistema nuevo. Otras alcanza con conectar lo que ya tienen.'],
    ['Construyo una primera parte', 'Empezamos por una tarea concreta, para que la usen y me digan qué cambiar.'],
    ['Seguimos con lo que sirvió', 'Ajusto, sumo tareas y acompaño al equipo mientras lo incorpora.'],
];
const CRITERIOS = [
    ['La última palabra es de una persona', 'El sistema prepara el trabajo. Lo importante se revisa antes de enviarse o cargarse.'],
    ['Sabés adónde van tus datos', 'Antes de empezar te digo qué información usa el sistema, con qué servicios y para qué.'],
    ['El costo se habla al principio', 'Si el sistema usa servicios pagos, como los de inteligencia artificial, lo estimamos antes de construir.'],
];

export default function Process() {
    return (
        <>
            <section id="como-trabajo" className="bg-[#dcebe4]">
                <div className="max-w-6xl mx-auto px-5 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-[1fr_1.5fr] gap-10 lg:gap-16">
                    <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.02em]">Cómo trabajo con tu empresa</h2>
                    <ol className="grid gap-8">
                        {PASOS.map(([titulo, texto], i) => (
                            <li key={titulo} className="grid grid-cols-[2.5rem_1fr] gap-4">
                                <span aria-hidden="true" className="text-3xl font-bold leading-none text-accion">{i + 1}</span>
                                <div>
                                    <h3 className="text-xl sm:text-2xl font-bold mb-1">{titulo}</h3>
                                    <p className="text-lg text-[#3d5148]">{texto}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section className="max-w-6xl mx-auto px-5 lg:px-8 py-16 lg:py-24">
                <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.02em] mb-8 lg:mb-12 max-w-[18ch]">El control lo tenés vos</h2>
                <div className="grid lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-16">
                    <div>
                        <h3 className="text-2xl sm:text-4xl font-bold tracking-[-0.015em] text-accion mb-3 max-w-[18ch]">{CRITERIOS[0][0]}</h3>
                        <p className="text-xl leading-relaxed text-tenue max-w-[40ch]">{CRITERIOS[0][1]}</p>
                    </div>
                    <div className="grid gap-8 content-start">
                        {CRITERIOS.slice(1).map(([titulo, texto]) => (
                            <div key={titulo}>
                                <h3 className="text-xl font-bold mb-1">{titulo}</h3>
                                <p className="text-lg leading-relaxed text-tenue">{texto}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
