import projects from '@/data/projects.json'

export default function ProjectsWindow() {
  return (
    <div className="mb-12">
      <div className="mb-2">
        <span className="text-[#98971a]">pedro@portfolio</span>
        <span className="text-[#ebdbb2]"> ~ $ </span>
        <span className="text-[#ebdbb2]">ls -la projects/</span>
      </div>
      
      <h2 className="text-[#d79921] text-xl font-bold mb-4">Projects</h2>
      
      <div className="space-y-6">
        {projects.map((project) => (
          <div key={project.name} className="border-l-2 border-[#504945] pl-4">
            <h3 className="text-[#b16286] font-bold text-lg mb-2">
              <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                {project.name}
              </a>
            </h3>
            <p className="mb-2 leading-relaxed">{project.description}</p>
            <div className="flex flex-wrap gap-2 mb-2">
              {project.tech.map((tech) => (
                <span key={tech} className="text-[#a89984] text-sm">
                  [{tech}]
                </span>
              ))}
            </div>
            <div className="flex gap-4 text-sm">
              <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                → GitHub
              </a>
              {project.links.live && project.links.live !== '#' && (
                <a href={project.links.live} target="_blank" rel="noopener noreferrer">
                  → Live Demo
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
