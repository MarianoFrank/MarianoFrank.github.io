import { Link } from 'react-router';
import IconCompound from './IconCompound';
import Technologies from './Technologies';
import { useLanguage } from '../context/LanguageContext';
import { preloadProjectPage } from './RoutesWithAnimation';

const ProjectCardSecundary = ({ project }) => {
    const { name, resume, technologies, id } = project;
    const { t } = useLanguage();

    return (
        <Link
            to={`/project/${id}`}
            onMouseEnter={preloadProjectPage}
            onFocus={preloadProjectPage}
            className="group relative w-full h-full bg-lightMode-surface dark:bg-darkMode-surface border border-lightMode-border dark:border-darkMode-border rounded-none p-6 flex flex-col justify-between gap-4 hover:border-lightMode-primary dark:hover:border-darkMode-primary hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_0px_#3B5BDB] dark:hover:shadow-[4px_4px_0px_0px_#7AA2F7] transition-[transform,border-color,box-shadow] duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-lightMode-primary dark:focus-visible:ring-darkMode-primary"
        >
            <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-bold text-lightMode-text dark:text-darkMode-text group-hover:text-lightMode-primary dark:group-hover:text-darkMode-primary transition-colors">
                        {name}
                    </h3>
                    <IconCompound
                        id="arrow-up-right-from-square"
                        className="text-sm text-lightMode-text_muted dark:text-darkMode-text_muted group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 mt-1"
                    />
                </div>

                <p className="text-sm text-lightMode-text_muted dark:text-darkMode-text_muted">
                    {t(resume.en, resume.es)}
                </p>
            </div>

            <Technologies technologies={technologies} />
        </Link>
    );
};

export default ProjectCardSecundary;
