import Button from "./Button";
import SvgIcon from "./SvgIcon";
import { useLanguage } from "../context/LanguageContext";

const Presentation = () => {
    const { t } = useLanguage();

    return (
        <section id="top" className="space-y-6 pt-2">
            <div
                style={{ animationDelay: "0ms" }}
                className="animate-slide-up flex flex-wrap items-center gap-2.5"
            >
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-none text-xs font-mono font-medium bg-lightMode-primary_light/80 dark:bg-darkMode-primary_light/50 text-lightMode-primary dark:text-darkMode-primary border border-lightMode-primary/30 dark:border-darkMode-primary/30">
                    <span className="w-2 h-2 bg-lightMode-primary dark:bg-darkMode-primary" />
                    <span>{t("Available for work", "Disponible para trabajar")}</span>
                </span>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-none text-xs font-mono font-medium bg-lightMode-surface dark:bg-darkMode-surface text-lightMode-text_muted dark:text-darkMode-text_muted border border-lightMode-border dark:border-darkMode-border">
                    <SvgIcon name="map-pin" className="w-3.5 h-3.5 text-lightMode-primary dark:text-darkMode-primary" />
                    <span>Santa Fe Capital, Argentina</span>
                </span>
            </div>

            <div style={{ animationDelay: "90ms" }} className="animate-slide-up space-y-2">
                <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-lightMode-text dark:text-darkMode-text">
                    Mariano Frank
                </h1>
                <p className="text-base sm:text-lg font-semibold text-lightMode-primary dark:text-darkMode-primary">
                    {t(
                        "Systems Analyst · Information Systems Engineering (4th–5th year)",
                        "Analista en Sistemas · Ingeniería en Sistemas de Información (4to–5to año)"
                    )}
                </p>
            </div>

            <p
                style={{ animationDelay: "180ms" }}
                className="animate-slide-up text-base leading-relaxed max-w-2xl text-lightMode-text_muted dark:text-darkMode-text_muted"
            >
                {t(
                    "Systems Analyst and Information Systems Engineering student (finishing 4th year, entering 5th). I am looking to join an IT or Systems team where I can contribute across software development, Linux environments, infrastructure, and networking. I have hands-on experience building full stack applications, managing databases, and working with containers, with a strong focus on reliability and continuous learning.",
                    "Analista en Sistemas y estudiante avanzado de Ingeniería en Sistemas de Información (finalizando 4to año e ingresando a 5to). Busco integrarme a un equipo de Sistemas donde pueda aportar tanto en desarrollo de software como en entornos Linux, infraestructura y redes. Tengo experiencia construyendo aplicaciones Full Stack, administrando bases de datos y trabajando con contenedores, con foco en la estabilidad de los sistemas y el aprendizaje continuo."
                )}
            </p>

            <div style={{ animationDelay: "260ms" }} className="animate-slide-up flex flex-wrap items-center gap-3 pt-1">
                <Button
                    text={t("View Resume", "Ver Currículum")}
                    url={`${import.meta.env.BASE_URL}cv.html`}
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
