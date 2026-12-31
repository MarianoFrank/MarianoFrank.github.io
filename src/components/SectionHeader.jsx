import IconCompound from './IconCompound';
import useColor from '../hook/useColors';

const SectionHeader = ({ text, icon, className = "" }) => {
    const { primaryColor } = useColor('special');
    return (
        <div className={`flex items-center gap-3 mb-6 pb-3 border-b border-lightMode-border dark:border-darkMode-border ${className}`}>
            {icon && (
                <span className="w-8 h-8 rounded-none bg-lightMode-primary_light dark:bg-darkMode-primary_light/40 border border-lightMode-primary/30 dark:border-darkMode-primary/30 flex items-center justify-center shrink-0">
                    <IconCompound id={icon} color={primaryColor} className="text-base" />
                </span>
            )}
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-lightMode-text dark:text-darkMode-text">
                {text}
            </h2>
        </div>
    );
};

export default SectionHeader;
