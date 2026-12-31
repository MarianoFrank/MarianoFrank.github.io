import Picture from "./Picture";
import Button from "./Button";
import { Link, useNavigate } from "react-router";
import Technologies from "./Technologies";
import { useLanguage } from "../context/LanguageContext";
import { preloadProjectPage } from "./RoutesWithAnimation";

const ProjectCardPrimary = ({ project, inverted = false }) => {
    const navigate = useNavigate();
    const { t } = useLanguage();

    return (
        <article
            onMouseEnter={preloadProjectPage}
            onFocus={preloadProjectPage}
            className={`group flex flex-col md:flex-row md:min-h-[17rem] ${
                inverted ? "md:flex-row-reverse" : ""
            } bg-lightMode-surface dark:bg-darkMode-surface border border-lightMode-border dark:border-darkMode-border rounded-none overflow-hidden hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-lightMode-primary dark:hover:border-darkMode-primary hover:shadow-[4px_4px_0px_0px_#3B5BDB] dark:hover:shadow-[4px_4px_0px_0px_#7AA2F7] transition-[transform,border-color,box-shadow] duration-150`}
        >
            <Link
                to={`/project/${project.id}`}
                aria-label={project.name}
                className="w-full md:w-[44%] shrink-0 aspect-video md:aspect-auto md:self-stretch overflow-hidden bg-lightMode-surface_hover dark:bg-darkMode-surface_hover block focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-lightMode-primary dark:focus-visible:ring-darkMode-primary"
            >
                <Picture
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ease-out"
                    imageName={`/${project.id}/miniature`}
                    alt={project.name}
                />
            </Link>

            <div className="p-6 flex flex-col justify-between gap-5 flex-1">
                <div className="space-y-3">
                    <h3 className="font-bold text-xl text-lightMode-text dark:text-darkMode-text">
                        {project.name}
                    </h3>
                    <p className="text-sm sm:text-base text-lightMode-text_muted dark:text-darkMode-text_muted">
                        {t(project.resume.en, project.resume.es)}
                    </p>
                    <Technologies technologies={project.technologies} className="pt-1" />
                </div>

                <div>
                    <Button
                        text={t("View Details", "Ver Detalles")}
                        icon="memo-circle-info"
                        buttonType="normal"
                        onClick={() => navigate(`/project/${project.id}`)}
                    />
                </div>
            </div>
        </article>
    );
};

export default ProjectCardPrimary;
