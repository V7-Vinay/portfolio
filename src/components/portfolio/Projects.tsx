import { ExternalLink, Github } from "lucide-react";

interface Project {
  title: string;
  description: string;
  tags: string[];
  image: string;
  github?: string;
  liveUrl?: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    title: "IncidentHub",
    description:
      "Full-stack MERN incident management platform with role-based access control, JWT refresh token rotation, team invitations, and analytics dashboard.",
    tags: ["MongoDB", "Express", "React", "Node.js", "Tailwind CSS", "Recharts"],
    image: "/incidenthub-dashboard.png",
    github: "https://github.com/V7-Vinay/incidenthub-mern",
    liveUrl: "https://incidenthub-mern.vercel.app",
    featured: true,
  },
  {
    title: "Oracle Alpha",
    description:
      "AI-powered GitHub repository intelligence platform with pgvector semantic search, RAG code chat, Tree-sitter dependency graphs, and async job workers.",
    tags: ["TypeScript", "Node.js", "PostgreSQL", "pgvector", "React", "Docker"],
    image: "/OracleAlpha.png",
    github: "https://github.com/V7-Vinay/Oracle_Alpha",
    liveUrl: "https://oracle-alpha-beryl.vercel.app",
  },
  {
    title: "APIForge",
    description:
      "Collaborative API development platform with multi-tenant RBAC workspaces, encrypted environments, SSRF-safe request execution, and WebSocket presence.",
    tags: ["FastAPI", "Python", "React", "TypeScript", "PostgreSQL", "Redis"],
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    github: "https://github.com/V7-Vinay/APIForge",
  },
  {
    title: "Medi Connect",
    description:
      "Multilingual, voice-enabled telemedicine app with AI-based symptom analysis and e-prescription workflows.",
    tags: ["React Native", "Node.js", "Firebase", "MongoDB", "NLP"],
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
    github: "https://github.com/kyarot/sih",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 relative bg-[#090612] overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_45%_at_75%_30%,rgba(80,32,122,0.28),transparent_65%),radial-gradient(ellipse_40%_40%_at_20%_80%,rgba(131,140,229,0.14),transparent_65%)]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#838CE5] mb-3">
            Selected Work
          </p>
          <h2 className="text-4xl md:text-5xl font-medium tracking-[-0.02em] text-white">
            Featured{" "}
            <span className="bg-gradient-to-r from-[#D6B9FC] to-[#838CE5] bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group flex flex-col backdrop-blur-xl bg-[#130E22]/75 rounded-3xl overflow-hidden border border-white/10 hover:border-[#D6B9FC]/45 transition-all duration-500 hover:shadow-[0_24px_60px_rgba(80,32,122,0.4)] hover:-translate-y-1.5"
            >
              <div className="relative overflow-hidden h-52 bg-[#0D0917]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#130E22] via-transparent to-transparent opacity-80" />
                {project.featured && (
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-semibold tracking-[0.14em] uppercase bg-[#D6B9FC] text-[#090612] shadow-[0_0_20px_rgba(214,185,252,0.4)]">
                    MERN Flagship
                  </span>
                )}
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-semibold mb-2.5 text-white">
                  {project.title}
                </h3>
                <p className="text-sm text-[#9E96B8] mb-5 leading-relaxed flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-[11px] rounded-full bg-[#50207A]/35 text-[#D6B9FC] border border-[#D6B9FC]/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-2 border-t border-white/[0.06]">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#D6B9FC] text-[#090612] hover:bg-[#e5d2fd] px-4 py-2.5 text-[11px] font-semibold tracking-[0.12em] uppercase transition-all duration-300 shadow-[0_0_20px_rgba(214,185,252,0.2)]"
                    >
                      <ExternalLink size={14} />
                      Live Site
                    </a>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub Repository`}
                      className={`${
                        project.liveUrl ? "" : "flex-1"
                      } inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.02] text-white hover:border-[#D6B9FC]/60 hover:text-[#D6B9FC] px-4 py-2.5 text-[11px] font-semibold tracking-[0.12em] uppercase transition-all duration-300`}
                    >
                      <Github size={14} />
                      {project.liveUrl ? "Repo" : "GitHub Repo"}
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
