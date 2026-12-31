import projects from "../data/projects";
import SectionHeader from "./SectionHeader";
import ProjectCardPrimary from "./ProjectCardPrimary";
import ProjectCardSecundary from "./ProjectCardSecundary";
import Reveal from "./Reveal";
import { useLanguage } from "../context/LanguageContext";

const Projects = () => {
    const { t } = useLanguage();

    return (
        <section id="projects" className="scroll-mt-24">
            <Reveal>
                <SectionHeader text={t("Projects", "Proyectos")} icon="folder-open" />
            </Reveal>

            <div className="space-y-8">
                <div className="space-y-6">
                    <Reveal delay={80}>
                        <ProjectCardPrimary
                            project={projects[0]}
                            colors={projects[0].colors}
                        />
                    </Reveal>
                    <Reveal delay={140}>
                        <ProjectCardPrimary
                            project={projects[1]}
                            colors={projects[1].colors}
                            inverted={true}
                        />
                    </Reveal>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {projects.map((project, index) => {
                        if (index < 2) return null;
                        return (
                            <Reveal key={project.id || index} delay={(index - 2) * 80} className="flex w-full">
                                <ProjectCardSecundary project={project} />
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Projects;
