import { useState } from 'react';

const MAIL = 'capanoandres@outlook.com';
const NO_SALIO = `El mensaje no se envió. Probá de nuevo o escribime a ${MAIL}.`;

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        painPoint: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');

        try {
            const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

            if (!accessKey) {
                throw new Error("API Key de Web3Forms no configurada.");
            }

            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    access_key: accessKey,
                    name: formData.name,
                    email: formData.email,
                    message: formData.painPoint,
                    subject: "¡Nuevo lead desde tu Landing Page!", // Asunto del correo
                    from_name: "Sitio Web - Capano Andrés",
                }),
            });

            const result = await response.json();

            if (result.success) {
                setIsSuccess(true);
                setFormData({ name: '', email: '', painPoint: '' });
            } else {
                setError(NO_SALIO);
            }
        } catch (err) {
            console.error("Error al enviar el formulario", err);
            setError(NO_SALIO);
        } finally {
            setIsSubmitting(false);
        }
    };

    const campo = (id) => ({ id, name: id, required: true, className: 'campo', value: formData[id], onChange: (e) => setFormData({ ...formData, [id]: e.target.value }) });

    return (
        <section id="contacto" className="bg-bosque text-white">
            <div className="max-w-6xl mx-auto px-5 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
                <div>
                    <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.02em] mb-5">Contame qué querés resolver</h2>
                    <p className="text-lg leading-relaxed text-white/85 max-w-[48ch]">
                        No hace falta que sepas de sistemas: con un par de líneas alcanza. La consulta es gratuita. Si preferís, escribime directo a{' '}
                        <a className="text-claro underline underline-offset-4" href={`mailto:${MAIL}`}>{MAIL}</a>.
                    </p>
                </div>

                {isSuccess ? (
                    <div role="status" className="rounded-lg bg-white text-tinta p-6 sm:p-8">
                        <h3 className="text-2xl font-bold mb-2">Recibí tu mensaje</h3>
                        <p className="text-tenue mb-6">Te escribo por mail en menos de 24 horas hábiles.</p>
                        <button type="button" className="boton" onClick={() => setIsSuccess(false)}>Enviar otro mensaje</button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="rounded-lg bg-white text-tinta p-6 sm:p-8 grid gap-5">
                        <div>
                            <label htmlFor="name" className="block font-semibold mb-1.5">Nombre</label>
                            <input type="text" autoComplete="name" {...campo('name')} />
                        </div>
                        <div>
                            <label htmlFor="email" className="block font-semibold mb-1.5">Mail</label>
                            <input type="email" autoComplete="email" {...campo('email')} />
                        </div>
                        <div>
                            <label htmlFor="painPoint" className="block font-semibold mb-1.5">¿Qué te gustaría resolver?</label>
                            <textarea rows="4" {...campo('painPoint')}></textarea>
                        </div>
                        {error && <p role="alert" className="text-[#b42318] font-semibold">{error}</p>}
                        <button type="submit" disabled={isSubmitting} className="boton">{isSubmitting ? 'Enviando…' : 'Enviar mensaje'}</button>
                    </form>
                )}
            </div>
        </section>
    );
}
