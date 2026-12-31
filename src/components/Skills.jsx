import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import SvgIcon from "./SvgIcon";
import { useLanguage } from "../context/LanguageContext";

const Skills = () => {
    const { t } = useLanguage();

    const skills = [
        t("Implementation of secure registration and login flows using tokens and validations.", "Implementación de flujos seguros de registro e inicio de sesión mediante tokens y validaciones."),
        t("Real-time communication technologies using WebSockets.", "Tecnologías para comunicación en tiempo real WebSockets."),
        t("API creation.", "Creación de APIs."),
        t("Database design and management.", "Diseño y administración de bases de datos."),
        t("Creation of dynamic and responsive user interfaces.", "Creación de interfaces de usuario dinámicas y responsivas."),
        t("Automation of notifications and email sending.", "Automatización de notificaciones y envíos de email."),
        t("Skilled in Docker for container management and environment setup.", "Habilidad en Docker para gestión de contenedores y configuración de entornos."),
        t("Development of forms and file handling.", "Desarrollo de formularios y manejo de archivos."),
    ];

    return (
        <section id="skills" className="scroll-mt-24">
            <Reveal>
                <SectionHeader text={t("Experience / Skills", "Experiencia / Habilidades")} icon="gear" />
            </Reveal>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {skills.map((skill, index) => (
                    <li key={index} className="flex">
                        <Reveal delay={index * 45} className="w-full flex">
                            <div className="w-full bg-lightMode-surface dark:bg-darkMode-surface border border-lightMode-border dark:border-darkMode-border rounded-none p-4 flex items-start gap-3 text-sm text-lightMode-text_muted dark:text-darkMode-text_muted hover:-translate-y-0.5 hover:border-lightMode-primary/60 dark:hover:border-darkMode-primary/60 transition-[transform,border-color] duration-150">
                                <span className="w-5 h-5 rounded-none bg-lightMode-primary_light dark:bg-darkMode-primary_light/40 text-lightMode-primary dark:text-darkMode-primary flex items-center justify-center shrink-0 mt-0.5">
                                    <SvgIcon name="check" className="w-3 h-3" />
                                </span>
                                <span className="leading-relaxed">{skill}</span>
                            </div>
                        </Reveal>
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default Skills;
