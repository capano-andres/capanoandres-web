import Header from './Header';
import Demo from './Demo';

export default function Hero() {
    return (
        <div className="bg-bosque text-white">
            <Header />
            <section className="max-w-6xl mx-auto px-5 lg:px-8 pt-8 lg:pt-12 pb-14 lg:pb-20">
                <div className="grid lg:grid-cols-[1.35fr_1fr] gap-6 lg:gap-14 lg:items-end mb-10">
                    <h1 className="text-[2.5rem] sm:text-6xl font-bold leading-[1.02] tracking-[-0.025em]">
                        Tu socio de{'\u00a0'}IA para crear software a medida.
                    </h1>
                    <div>
                        <p className="text-lg leading-relaxed text-white/85 mb-6">
                            Soy desarrollador independiente en Buenos Aires. Miro cómo trabaja tu empresa, veo dónde la IA ayuda de verdad y construyo el sistema.
                        </p>
                        <a href="#contacto" className="boton boton-claro">Pedir consulta gratuita</a>
                    </div>
                </div>
                <Demo />
            </section>
        </div>
    );
}
