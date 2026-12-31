import Presentation from '../components/Presentation';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Contact from '../components/Contact';

const Home = () => {
    return (
        <div className="w-full">
            <main className="max-w-4xl mx-auto px-5 sm:px-6 py-12 sm:py-16 space-y-20">
                <Presentation />
                <Projects />
                <Skills />
                <Contact />
            </main>

            <footer className="max-w-4xl mx-auto px-5 sm:px-6 py-8 border-t border-lightMode-border dark:border-darkMode-border text-center text-xs text-lightMode-text_muted dark:text-darkMode-text_muted">
                © {new Date().getFullYear()} Mariano Frank
            </footer>
        </div>
    );
};

export default Home;
