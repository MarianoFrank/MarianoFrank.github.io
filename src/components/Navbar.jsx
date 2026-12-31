import { useLocation, useNavigate } from "react-router";
import { useDarkMode } from "../context/DarkModeContext";
import { useLanguage } from "../context/LanguageContext";
import SvgIcon from "./SvgIcon";

const Navbar = () => {
    const { darkMode, toggleDarkMode } = useDarkMode();
    const { t, getCurrentLanguage, toggleLanguage } = useLanguage();
    const location = useLocation();
    const navigate = useNavigate();
    const isHome = location.pathname === "/";

    const navLinks = [
        { href: "#projects", label: t("Projects", "Proyectos") },
        { href: "#skills", label: t("Skills", "Habilidades") },
        { href: "#contact", label: t("Contact", "Contacto") },
    ];

    return (
        <header className="sticky top-0 z-40 w-full border-b border-lightMode-border dark:border-darkMode-border bg-lightMode-bg dark:bg-darkMode-bg">
            <nav className="max-w-4xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-4">
                <div className="flex items-center gap-6">
                    {isHome ? (
                        <a
                            href="#top"
                            className="font-mono font-semibold text-sm tracking-tight text-lightMode-text dark:text-darkMode-text flex items-center gap-2 hover:text-lightMode-primary dark:hover:text-darkMode-primary transition-colors"
                        >
                            <span className="w-2 h-2 bg-lightMode-primary dark:bg-darkMode-primary inline-block" />
                            <span>~/portfolio</span>
                        </a>
                    ) : (
                        <button
                            type="button"
                            onClick={() => navigate("/")}
                            className="inline-flex items-center gap-2 text-sm font-medium text-lightMode-text_muted dark:text-darkMode-text_muted hover:text-lightMode-primary dark:hover:text-darkMode-primary transition-colors"
                        >
                            <SvgIcon name="arrow-left" className="w-3.5 h-3.5" />
                            <span>{t("Back to portfolio", "Volver al portfolio")}</span>
                        </button>
                    )}

                    {isHome && (
                        <ul className="hidden sm:flex items-center gap-5 text-sm font-medium">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        className="text-lightMode-text_muted dark:text-darkMode-text_muted hover:text-lightMode-primary dark:hover:text-darkMode-primary transition-colors"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={toggleLanguage}
                        aria-label={t("Switch language", "Cambiar idioma")}
                        className="h-9 px-2.5 rounded-none border border-lightMode-border dark:border-darkMode-border bg-lightMode-surface dark:bg-darkMode-surface hover:bg-lightMode-surface_hover dark:hover:bg-darkMode-surface_hover text-xs font-mono font-medium text-lightMode-text dark:text-darkMode-text transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-lightMode-primary dark:focus-visible:ring-darkMode-primary"
                    >
                        {getCurrentLanguage() === "en" ? "ES" : "EN"}
                    </button>

                    <button
                        type="button"
                        onClick={toggleDarkMode}
                        aria-label={t("Toggle dark mode", "Cambiar tema")}
                        className="w-9 h-9 rounded-none border border-lightMode-border dark:border-darkMode-border bg-lightMode-surface dark:bg-darkMode-surface hover:bg-lightMode-surface_hover dark:hover:bg-darkMode-surface_hover flex items-center justify-center text-lightMode-text dark:text-darkMode-text transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-lightMode-primary dark:focus-visible:ring-darkMode-primary"
                    >
                        <SvgIcon name={darkMode ? "sun" : "moon"} className="w-4 h-4" />
                    </button>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;
