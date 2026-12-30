import { ArrowUpRight, Github, Layers, Linkedin, Mail } from "lucide-react";

const coreStack = [
  { label: "Frontend", value: "React · TypeScript" },
  { label: "Backend", value: "Node.js · FastAPI · Python" },
  { label: "Data", value: "PostgreSQL · MongoDB · Redis" },
  { label: "Infra", value: "Docker · GitHub Actions" },
];

export const Hero = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#090612] pt-28 pb-20 lg:pt-20 lg:pb-0"
    >
      {/* Ambient #50207A & #838CE5 atmospheric glows */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_72%_45%,rgba(80,32,122,0.48),transparent_70%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_40%_40%_at_18%_75%,rgba(131,140,229,0.12),transparent_65%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-10 items-center">
          {/* Left Column — Headline, Copy, Pill CTAs, Social Proof */}
          <div className="lg:col-span-6 space-y-7">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-medium tracking-[-0.03em] leading-[1.08] text-white">
              Secure web platforms{" "}
              <span className="block">&amp; AI developer tools</span>
              <span className="block bg-gradient-to-r from-[#D6B9FC] to-[#838CE5] bg-clip-text text-transparent">
                built end-to-end
              </span>
            </h1>

            <p className="text-sm sm:text-base text-[#9E96B8] max-w-md leading-relaxed">
              I&apos;m Vinay, a full-stack developer in Bangalore. I build secure
              web platforms and AI-powered developer tools with React,
              TypeScript, Node.js, Python, PostgreSQL, Redis, and Docker.
            </p>

            {/* Pill CTAs matching reference */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => scrollToSection("projects")}
                className="inline-flex items-center justify-center rounded-full bg-[#D6B9FC] text-[#090612] hover:bg-[#e5d2fd] px-7 py-3.5 text-[11px] font-semibold tracking-[0.14em] uppercase transition-all duration-300 shadow-[0_0_30px_rgba(214,185,252,0.28)] hover:shadow-[0_0_45px_rgba(214,185,252,0.45)]"
              >
                View Projects
              </button>

              <a
                href="/V7_Resume.pdf"
                download="Vinay-Resume.pdf"
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/[0.02] text-white hover:border-[#D6B9FC]/60 hover:bg-white/[0.06] px-7 py-3.5 text-[11px] font-semibold tracking-[0.14em] uppercase transition-all duration-300"
              >
                Download Resume
              </a>
            </div>

            {/* Bottom Social / Stack Proof Row */}
            <div className="pt-4 flex flex-wrap items-center gap-5">
              <div className="flex -space-x-2.5">
                <a
                  href="https://github.com/V7-Vinay"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-9 h-9 rounded-full bg-[#161026] border border-[#D6B9FC]/35 flex items-center justify-center text-[#D6B9FC] hover:scale-110 hover:z-10 transition-transform"
                >
                  <Github size={15} />
                </a>
                <a
                  href="https://www.linkedin.com/in/vinay-gb-2918842a2/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-full bg-[#161026] border border-[#838CE5]/40 flex items-center justify-center text-[#838CE5] hover:scale-110 hover:z-10 transition-transform"
                >
                  <Linkedin size={15} />
                </a>
                <a
                  href="mailto:vinyvini718@gmail.com"
                  aria-label="Email"
                  className="w-9 h-9 rounded-full bg-[#161026] border border-white/20 flex items-center justify-center text-white/90 hover:scale-110 hover:z-10 transition-transform"
                >
                  <Mail size={15} />
                </a>
              </div>

              <div className="space-y-0.5">
                <p className="text-xs font-medium text-white">
                  Open to SWE Internships &amp; 2027 Full-Time Roles
                </p>
                <p className="text-[11px] text-[#9E96B8] tracking-wide">
                  React · TypeScript · Node.js · Python · FastAPI · PostgreSQL · Redis · Docker
                </p>
              </div>
            </div>
          </div>

          {/* Right Column — Layered Glassmorphic Dashboard Visual */}
          <div className="lg:col-span-6 relative flex items-center justify-center py-6">
            <div className="relative w-full max-w-[460px]">
              {/* Central Framed Workspace Visual */}
              <div className="relative mx-auto w-[82%] aspect-[4/4.3] rounded-2xl overflow-hidden border border-white/10 bg-[#120C21] shadow-[0_30px_80px_rgba(0,0,0,0.85)]">
                <img
                  src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=900&q=80"
                  alt="Developer workspace"
                  className="w-full h-full object-cover opacity-65 saturate-50 contrast-110"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#090612]/90 via-[#50207A]/30 to-transparent" />
              </div>

              {/* Top-Right Floating Card: Pie Chart (Stack Split) */}
              <div className="absolute -top-4 right-0 sm:-right-4 w-44 sm:w-48 p-4 rounded-2xl bg-[#161026]/85 backdrop-blur-xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.75)]">
                <p className="text-[10px] font-medium tracking-[0.16em] uppercase text-[#9E96B8] mb-3">
                  Stack Summary
                </p>
                <div className="flex items-center justify-center">
                  <svg viewBox="0 0 100 100" className="w-24 h-24 -rotate-90">
                    {/* Deep Purple slice (#50207A) */}
                    <circle
                      cx="50"
                      cy="50"
                      r="36"
                      fill="transparent"
                      stroke="#50207A"
                      strokeWidth="36"
                      strokeDasharray="226.2"
                      strokeDashoffset="0"
                    />
                    {/* Periwinkle slice (#838CE5) */}
                    <circle
                      cx="50"
                      cy="50"
                      r="18"
                      fill="transparent"
                      stroke="#838CE5"
                      strokeWidth="36"
                      strokeDasharray="113.1"
                      strokeDashoffset="35"
                    />
                    {/* Lavender slice (#D6B9FC) */}
                    <circle
                      cx="50"
                      cy="50"
                      r="18"
                      fill="transparent"
                      stroke="#D6B9FC"
                      strokeWidth="36"
                      strokeDasharray="42 113.1"
                      strokeDashoffset="0"
                    />
                  </svg>
                </div>
              </div>

              {/* Bottom-Right Floating Card: GitHub Link */}
              <a
                href="https://github.com/V7-Vinay"
                target="_blank"
                rel="noopener noreferrer"
                className="group/gh absolute -bottom-5 right-0 sm:-right-2 w-48 sm:w-52 p-4 rounded-2xl bg-[#161026]/90 backdrop-blur-xl border border-white/10 hover:border-[#D6B9FC]/50 shadow-[0_20px_50px_rgba(0,0,0,0.75)] transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-medium tracking-[0.16em] uppercase text-[#9E96B8]">
                    GitHub
                  </span>
                  <ArrowUpRight
                    size={14}
                    className="text-[#D6B9FC] group-hover/gh:translate-x-0.5 group-hover/gh:-translate-y-0.5 transition-transform"
                  />
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#50207A]/50 border border-[#D6B9FC]/25 flex items-center justify-center text-[#D6B9FC]">
                    <Github size={17} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      @V7-Vinay
                    </p>
                    <p className="text-[11px] text-[#9E96B8]">
                      View repos &amp; CI
                    </p>
                  </div>
                </div>
              </a>

              {/* Bottom-Left Floating Card: Core Stack */}
              <div className="absolute -bottom-6 left-0 sm:-left-4 w-56 sm:w-60 p-4 rounded-2xl bg-[#161026]/90 backdrop-blur-xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.75)]">
                <div className="flex items-center gap-1.5 mb-3">
                  <Layers size={12} className="text-[#D6B9FC]" />
                  <p className="text-[10px] font-medium tracking-[0.16em] uppercase text-[#9E96B8]">
                    Core Stack
                  </p>
                </div>
                <div className="space-y-2">
                  {coreStack.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-baseline justify-between gap-2 text-[11px]"
                    >
                      <span className="text-[#9E96B8]">{item.label}</span>
                      <span className="text-white/95 font-medium text-right">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
