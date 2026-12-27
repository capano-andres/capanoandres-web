import Hero from './components/Hero';
import Services from './components/Services';
import Process from './components/Process';
import Contact from './components/Contact';

function App() {
  return (
    <>
      <main>
        <Hero />
        <Services />
        <Process />
        <Contact />
      </main>

      <footer className="bg-bosque text-white/85 border-t border-white/20">
        <div className="max-w-6xl mx-auto px-5 lg:px-8 py-8 flex flex-wrap items-center justify-between gap-x-10 gap-y-3">
          <p>
            <strong className="font-semibold text-white">Andrés Nicolás Capano</strong>
            <br />
            Software a medida con inteligencia artificial. Buenos Aires, Argentina.
          </p>
          <a className="inline-flex items-center min-h-11 underline underline-offset-4 hover:text-white" href="/privacidad">Política de privacidad de Panel de Mensajes</a>
        </div>
      </footer>
    </>
  );
}

export default App;
