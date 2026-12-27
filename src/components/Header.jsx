export default function Header() {
    return (
        <header className="max-w-6xl mx-auto px-5 lg:px-8 py-5 flex items-center justify-between gap-4">
            <a href="/" className="flex items-center gap-3 min-h-11 font-bold text-lg text-white">
                <img src="/Favicon.svg" alt="" width="46" height="34" />
                Andrés Capano
            </a>
            <nav aria-label="Principal" className="flex items-center gap-7 text-white">
                <a href="#que-construyo" className="hidden md:inline-flex items-center min-h-11 hover:underline underline-offset-4">Qué construyo</a>
                <a href="#como-trabajo" className="hidden md:inline-flex items-center min-h-11 hover:underline underline-offset-4">Cómo trabajo</a>
                <a href="#contacto" className="inline-flex items-center min-h-11 font-semibold underline underline-offset-4">Contacto</a>
            </nav>
        </header>
    );
}
