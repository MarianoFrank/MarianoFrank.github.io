import { useState, useEffect } from "react";
import Tooltip from "./Tooltip";
import Button from "./Button";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { useLanguage } from "../context/LanguageContext";

const Contact = () => {
    const { t } = useLanguage();
    const defaultCopiedMsg = t("Copy", "Copiar");
    const [copiedMsg, setCopiedMsg] = useState(defaultCopiedMsg);

    useEffect(() => {
        setCopiedMsg(defaultCopiedMsg);
    }, [defaultCopiedMsg]);

    const copyToClipboard = () => {
        navigator.clipboard
            .writeText("marianofrank@hotmail.com")
            .then(() => {
                setCopiedMsg(t("Copied!", "¡Copiado!"));
                setTimeout(() => setCopiedMsg(defaultCopiedMsg), 2000);
            })
            .catch(() => {
                setCopiedMsg(t("Copy error", "Error al copiar"));
            });
    };

    return (
        <section id="contact" className="scroll-mt-24">
            <Reveal>
                <SectionHeader text={t("Contact", "Contacto")} icon="mailbox-flag-up" />
            </Reveal>

            <Reveal delay={80}>
                <div className="bg-lightMode-surface dark:bg-darkMode-surface border border-lightMode-border dark:border-darkMode-border rounded-none p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex flex-wrap items-center gap-2.5">
                    <Tooltip content={copiedMsg}>
                        <Button
                            icon="copy"
                            onClick={copyToClipboard}
                            buttonType="normal"
                            text="marianofrank@hotmail.com"
                        />
                    </Tooltip>

                    <Tooltip content={t("Send me an email", "Enviame un mail")}>
                        <Button
                            icon="paper-plane"
                            buttonType="special"
                            url="mailto:marianofrank@hotmail.com"
                        />
                    </Tooltip>
                </div>

                <div className="flex items-center gap-2.5">
                    <Tooltip content="GitHub">
                        <Button
                            iconSvg="github"
                            buttonType="normal"
                            url="https://github.com/MarianoFrank"
                            aria-label="GitHub"
                        />
                    </Tooltip>

                    <Tooltip content="LinkedIn">
                        <Button
                            iconSvg="linkedin"
                            buttonType="normal"
                            url="https://www.linkedin.com/in/frankmariano/"
                            aria-label="LinkedIn"
                        />
                    </Tooltip>

                    <Tooltip content="Instagram">
                        <Button
                            iconSvg="instagram"
                            buttonType="normal"
                            url="https://www.instagram.com/marian_002/"
                            aria-label="Instagram"
                        />
                    </Tooltip>
                </div>
            </div>
            </Reveal>
        </section>
    );
};

export default Contact;
