import { useParams, useNavigate } from 'react-router';
import projects from '../data/projects';
import { useDarkMode } from "../context/DarkModeContext";
import Button from '../components/Button';
import SectionHeader from '../components/SectionHeader';
import { useLanguage } from '../context/LanguageContext';

const ProjectPage = () => {
    const { id } = useParams();
    const project = projects.find((p) => p.id === id);
    const { darkMode } = useDarkMode();
    const { t, getCurrentLanguage } = useLanguage();
    const navigate = useNavigate();

    if (!project) {
        return (
            <main className="max-w-4xl mx-auto px-5 sm:px-6 py-20 text-center space-y-6">
                <h1 className="text-2xl font-bold text-lightMode-text dark:text-darkMode-text">
                    {t("Project not found", "Proyecto no encontrado")}
                </h1>
                <Button
                    onClick={() => navigate("/")}
                    icon="arrow-left"
                    text={t("Back to portfolio", "Volver al portfolio")}
                    buttonType="special"
                    invertIcon={true}
                />
            </main>
        );
    }

    const currentLang = getCurrentLanguage();
    const videoUrl = project.videos
        ? currentLang === 'es'
            ? project.videos.spanish
            : project.videos.english
        : null;

    return (
        <main className="max-w-4xl mx-auto px-5 sm:px-6 py-12 sm:py-16 space-y-14">
            <header className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-lightMode-border dark:border-darkMode-border">
                    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-lightMode-text dark:text-darkMode-text">
                        {project.name}
                    </h1>
                    <Button
                        iconSvg="github"
                        buttonType="special"
                        text={t("View on GitHub", "Ver en GitHub")}
                        url={project.github}
                    />
                </div>

                <div
                    className="space-y-4 text-base leading-relaxed text-lightMode-text_muted dark:text-darkMode-text_muted"
                    dangerouslySetInnerHTML={{ __html: t(project.introduction.en, project.introduction.es) }}
                />
            </header>

            <section className="space-y-6">
                <SectionHeader text={t("Technologies", "Tecnologías")} icon="code" />

                <p className="text-sm sm:text-base text-lightMode-text_muted dark:text-darkMode-text_muted">
                    {t(
                        "I developed this project mainly using the following tools and technologies:",
                        "Este proyecto lo desarrollé utilizando principalmente las siguientes herramientas y tecnologías:"
                    )}
                </p>

                <ul className={`grid grid-cols-1 ${project.technologies.length < 5 ? "md:grid-cols-1" : "md:grid-cols-2"} gap-3.5`}>
                    {project.technologies.map((tech, index) => (
                        <li
                            key={index}
                            className="bg-lightMode-surface dark:bg-darkMode-surface border border-lightMode-border dark:border-darkMode-border rounded-none p-4 flex items-start gap-3"
                        >
                            <span
                                dangerouslySetInnerHTML={{ __html: darkMode ? tech.icon.dark : tech.icon.light }}
                                className="text-base shrink-0 mt-0.5"
                            />
                            <p className="text-sm text-lightMode-text_muted dark:text-darkMode-text_muted">
                                <span className="font-semibold text-lightMode-text dark:text-darkMode-text">
                                    {tech.name}
                                </span>
                                {tech.description ? ` ${t(tech.description.en, tech.description.es)}` : ""}
                            </p>
                        </li>
                    ))}
                </ul>
            </section>

            {videoUrl && (
                <section className="space-y-6">
                    <SectionHeader text={t("Demonstration", "Demostración")} icon="image-polaroid" />

                    <p className="text-sm sm:text-base text-lightMode-text_muted dark:text-darkMode-text_muted">
                        {t("Here is a video of", "A continuación, te presento un video de")}{" "}
                        <span className="font-semibold text-lightMode-text dark:text-darkMode-text">
                            {project.name}
                        </span>{" "}
                        {t("so you can better understand how it works.", "para que puedas conocer mejor su funcionamiento.")}
                    </p>

                    <div className="w-full overflow-hidden rounded-none border border-lightMode-border dark:border-darkMode-border bg-lightMode-surface dark:bg-darkMode-surface shadow-sm aspect-video">
                        <iframe
                            className="w-full h-full"
                            src={videoUrl.replace("youtu.be/", "www.youtube.com/embed/")}
                            title={`${project.name} demo`}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />
                    </div>
                </section>
            )}

            <div className="pt-2">
                <Button
                    onClick={() => navigate("/")}
                    icon="arrow-left"
                    text={t("Back to portfolio", "Volver al portfolio")}
                    buttonType="normal"
                    invertIcon={true}
                />
            </div>
        </main>
    );
};

export default ProjectPage;
