import Button from "./Button";
import { useLanguage } from "../context/LanguageContext";

const Presentation = () => {
    const { t } = useLanguage();

    const handleDownload = () => {
        const link = document.createElement('a');
        link.href = `${import.meta.env.BASE_URL}pdf/cv.pdf`;
        link.download = 'CV_Frank_Mariano.pdf';
        link.click();
    };

    return (
        <section id="top" className="space-y-6 pt-2">
            <div
                style={{ animationDelay: "0ms" }}
                className="animate-slide-up inline-flex items-center gap-2 px-3 py-1 rounded-none text-xs font-mono font-medium bg-lightMode-primary_light/80 dark:bg-darkMode-primary_light/50 text-lightMode-primary dark:text-darkMode-primary border border-lightMode-primary/30 dark:border-darkMode-primary/30"
            >
                <span className="w-2 h-2 bg-lightMode-primary dark:bg-darkMode-primary" />
                <span>{t("Available for new opportunities", "Disponible para nuevas oportunidades")}</span>
            </div>

            <div style={{ animationDelay: "90ms" }} className="animate-slide-up space-y-2">
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-lightMode-text dark:text-darkMode-text">
                    Mariano Frank
                </h1>
                <p className="text-lg sm:text-xl font-semibold text-lightMode-primary dark:text-darkMode-primary">
                    {t("Full Stack Developer · Systems Engineering", "Desarrollador Full Stack · Ingeniería en Sistemas")}
                </p>
            </div>

            <p
                style={{ animationDelay: "180ms" }}
                className="animate-slide-up text-base sm:text-lg leading-relaxed max-w-2xl text-lightMode-text_muted dark:text-darkMode-text_muted"
            >
                {t(
                    "👨💻 Full Stack Developer & Systems Engineering student Argentine 🇦🇷 I'm actively looking for a job opportunity where I can contribute my knowledge, and continue growing as a developer. I have experience building robust backends and creating dynamic interfaces. I am interested in being part of a team where I can learn, develop scalable solutions, and take on new challenges 🚀. Ready to work and eager to contribute.",
                    "👨💻 Desarrollador Full Stack | Estudiante de Ingeniería en Sistemas de Argentina 🇦🇷 Estoy buscando activamente una oportunidad laboral donde pueda aportar mis conocimientos, y seguir creciendo como desarrollador. Tengo experiencia construyendo backends robustos y creando interfaces dinámicas. Me interesa formar parte de un equipo donde pueda aprender, desarrollar soluciones escalables y asumir nuevos desafíos 🚀. Listo para trabajar y con muchas ganas de aportar."
                )}
            </p>

            <div style={{ animationDelay: "260ms" }} className="animate-slide-up flex flex-wrap items-center gap-3 pt-1">
                <Button
                    text={t("Download Resume", "Descargar Currículum")}
                    onClick={handleDownload}
                    icon="file-user"
                    buttonType="special"
                />
                <Button
                    text={t("View Projects", "Ver Proyectos")}
                    iconSvg="arrow-down"
                    buttonType="normal"
                    url="#projects"
                />
            </div>
        </section>
    );
};

export default Presentation;
