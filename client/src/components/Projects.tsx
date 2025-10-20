import { ExternalLink, Github } from "lucide-react";

const Projects = () => {

  const projects = [
    {
      title: "E-Commerce Platform",
      category: "Web Application",
      description: "Full-featured shopping platform with real-time inventory and payment integration.",
      tags: ["React", "Node.js", "MongoDB"],
      image: "🛒",
    },
    {
      title: "SaaS Dashboard",
      category: "Enterprise Solution",
      description: "Analytics dashboard with data visualization and real-time updates.",
      tags: ["Next.js", "TypeScript", "PostgreSQL"],
      image: "📊",
    },
    {
      title: "Social Media App",
      category: "Mobile App",
      description: "Community platform with posting, commenting, and real-time notifications.",
      tags: ["React", "Firebase", "Tailwind"],
      image: "💬",
    },
    {
      title: "Task Management",
      category: "Productivity Tool",
      description: "Collaborative project management with kanban boards and team features.",
      tags: ["Vue.js", "Express", "MongoDB"],
      image: "✓",
    },
  ];

  return (
    <section id="portfolio" className="relative py-24 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My Portfolio
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full mx-auto mb-4" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Featured projects showcasing my expertise in frontend development
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="card-elevated rounded-2xl overflow-hidden group"
            >
              {/* Project Image Placeholder */}
              <div className="h-56 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-8xl">
                {project.image}
              </div>

              {/* Project Info */}
              <div className="p-6">
                <div className="text-xs text-primary font-semibold mb-2 uppercase tracking-wider">
                  {project.category}
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 rounded-full bg-secondary text-foreground text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3 pt-2 border-t border-border">
                  <button className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                    <Github size={16} />
                    Code
                  </button>
                  <button className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                    <ExternalLink size={16} />
                    Live Demo
                  </button>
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
