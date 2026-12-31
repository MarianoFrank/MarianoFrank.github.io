import { useDarkMode } from '../context/DarkModeContext';

const Technologies = ({ technologies, className = "" }) => {
    const { darkMode } = useDarkMode();
    return (
        <ul className={`flex flex-wrap gap-1.5 items-center ${className}`}>
            {technologies.map((tech, index) => {
                return (
                    <li
                        key={index}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-none text-xs font-mono font-medium bg-lightMode-surface_hover dark:bg-darkMode-surface_hover border border-lightMode-border dark:border-darkMode-border text-lightMode-text_muted dark:text-darkMode-text_muted"
                    >
                        <span
                            dangerouslySetInnerHTML={{ __html: darkMode ? tech.icon.dark : tech.icon.light }}
                            className="text-xs leading-none flex items-center"
                        />
                        <span>{tech.name}</span>
                    </li>
                );
            })}
        </ul>
    );
};

export default Technologies;
