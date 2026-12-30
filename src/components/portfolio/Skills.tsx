import { Code2, Container, Database, Server } from "lucide-react";

const skills = [
  {
    icon: Code2,
    title: "Frontend & UI",
    description:
      "React, TypeScript, Next.js, Tailwind CSS, Vite, Recharts, Responsive Design",
  },
  {
    icon: Server,
    title: "Backend & APIs",
    description:
      "Node.js, Express, Python, FastAPI, REST APIs, WebSockets, OAuth 2.0, RBAC",
  },
  {
    icon: Database,
    title: "Databases & AI",
    description:
      "PostgreSQL (pgvector), MongoDB, Redis, SQLAlchemy, RAG, Embeddings, Tree-sitter",
  },
  {
    icon: Container,
    title: "DevOps & Testing",
    description:
      "Docker, GitHub Actions, Git, Jest, Vitest, Pytest, Playwright, Vercel, Render",
  },
];

export const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 relative bg-[#090612] overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_20%_20%,rgba(80,32,122,0.2),transparent_65%),radial-gradient(ellipse_45%_40%_at_80%_80%,rgba(131,140,229,0.12),transparent_65%)]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#838CE5] mb-3">
            Capabilities
          </p>
          <h2 className="text-4xl md:text-5xl font-medium tracking-[-0.02em] text-white">
            Skills &amp;{" "}
            <span className="bg-gradient-to-r from-[#D6B9FC] to-[#838CE5] bg-clip-text text-transparent">
              Expertise
            </span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={index}
                className="group backdrop-blur-xl bg-[#130E22]/75 rounded-2xl p-6 border border-white/10 hover:border-[#D6B9FC]/40 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(80,32,122,0.35)] hover:-translate-y-1.5"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#D6B9FC] to-[#838CE5] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-[0_0_24px_rgba(214,185,252,0.25)]">
                  <Icon className="text-[#090612]" size={22} />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-white">
                  {skill.title}
                </h3>
                <p className="text-sm text-[#9E96B8] leading-relaxed">
                  {skill.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
