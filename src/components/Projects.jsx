import ProjectCard from "./ProjectCard";
import { projects } from "../projects";

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-[#020617] text-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12 bg-gradient-to-r from-indigo-400 to-blue-500 bg-clip-text text-transparent">
          My Projects
        </h2>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(350px,1fr))] gap-5">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
