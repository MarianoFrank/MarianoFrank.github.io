import { forwardRef, useState } from "react";
import IconCompound from "./IconCompound";
import SvgIcon from "./SvgIcon";
import useColor from "../hook/useColors";

const Button = forwardRef(
    ({ text, icon, iconSvg, buttonType = "normal", onClick, invertIcon = false, url, className = "", ...rest }, ref) => {
        const [isClicked, setIsClicked] = useState(false);
        const isSpecial = buttonType === "special";
        const { primaryColor } = useColor(isSpecial ? "special" : "normal");

        const handleButtonClick = () => {
            setIsClicked(true);
            setTimeout(() => {
                if (onClick) onClick();
                setIsClicked(false);
            }, 140);
        };

        const faceClasses = isSpecial
            ? "bg-lightMode-primary_light dark:bg-darkMode-primary_light border-lightMode-primary dark:border-darkMode-primary text-lightMode-primary dark:text-darkMode-primary hover:brightness-95 dark:hover:brightness-110"
            : "bg-lightMode-surface dark:bg-darkMode-surface border-[#9AA5CE] dark:border-[#414868] text-lightMode-text dark:text-darkMode-text hover:bg-lightMode-surface_hover dark:hover:bg-darkMode-surface_hover";

        const baseShadowClasses = isSpecial
            ? "bg-lightMode-primary dark:bg-darkMode-primary"
            : "bg-[#9AA5CE] dark:bg-[#414868]";

        const content = (
            <span className={`inline-flex items-center justify-center gap-2 ${invertIcon ? "flex-row-reverse" : "flex-row"}`}>
                {text && <span>{text}</span>}
                {icon && (
                    <IconCompound
                        id={icon}
                        className="text-base leading-none"
                        color={isSpecial ? primaryColor : undefined}
                    />
                )}
                {iconSvg && <SvgIcon name={iconSvg} className="w-4 h-4" />}
            </span>
        );

        const sharedFaceStyle = `relative z-10 inline-flex items-center justify-center h-10 ${
            text ? "px-4" : "w-10 px-0"
        } rounded-none border-2 text-sm font-semibold cursor-pointer select-none transition-transform duration-100 active:translate-y-[0.2rem] focus:outline-none focus-visible:ring-2 focus-visible:ring-lightMode-primary dark:focus-visible:ring-darkMode-primary focus-visible:ring-offset-2 focus-visible:ring-offset-lightMode-bg dark:focus-visible:ring-offset-darkMode-bg ${
            isClicked ? "translate-y-[0.2rem]" : ""
        } ${faceClasses}`;

        const wrapperClasses = `relative inline-block w-fit pb-[0.2rem] ${className}`;

        if (url) {
            return (
                <a
                    ref={ref}
                    href={url}
                    target={url.startsWith("#") ? undefined : "_blank"}
                    rel={url.startsWith("#") ? undefined : "noopener noreferrer"}
                    className={wrapperClasses}
                    {...rest}
                >
                    <span className={sharedFaceStyle}>{content}</span>
                    <span
                        aria-hidden="true"
                        className={`absolute top-[0.2rem] left-0 w-full h-[calc(100%-0.2rem)] rounded-none ${baseShadowClasses}`}
                    />
                </a>
            );
        }

        return (
            <div className={wrapperClasses}>
                <button
                    ref={ref}
                    type="button"
                    onClick={handleButtonClick}
                    className={sharedFaceStyle}
                    {...rest}
                >
                    {content}
                </button>
                <span
                    aria-hidden="true"
                    className={`absolute top-[0.2rem] left-0 w-full h-[calc(100%-0.2rem)] rounded-none ${baseShadowClasses}`}
                />
            </div>
        );
    }
);

Button.displayName = "Button";

export default Button;
