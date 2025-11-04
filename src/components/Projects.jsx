import { projects } from "../projects";

const Projects = () => {
  return (
    <section id="projects" className="px-6 py-16 bg-dark">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="mb-12 text-3xl font-bold text-transparent md:text-4xl font-heading bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan bg-clip-text">
          Projects
        </h2>

        <div className="grid grid-cols-[repeat(auto-fill,minmax(350px,1fr))] gap-5">
          {projects.map((project, i) => (
            <div
              key={i}
              className="group bg-dark-light rounded-xl overflow-hidden shadow-md 
                         transition-all duration-300 transform hover:shadow-[0_0_20px_rgba(99,102,241,0.4)]"
            >
              {/* Project image */}
              {project.image && (
                <img
                  src={project.image}
                  alt={project.title}
                  className="object-cover w-full h-48"
                />
              )}

              <div className="p-6 font-sans text-left">
                <h3 className="mb-2 text-xl font-semibold font-heading text-text-main">
                  {project.title}
                </h3>
                <p className="mb-4 text-text-subtle">{project.description}</p>

                {/* Tech badges */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 text-xs font-medium rounded-full bg-accent-blue text-dark"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors duration-300 text-text-main hover:text-accent-purple"
                  >
                    GitHub
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors duration-300 text-text-main hover:text-accent-blue"
                  >
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
