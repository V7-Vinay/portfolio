import { Award, GraduationCap } from "lucide-react";

export const About = () => {
  return (
    <section id="about" className="py-24 px-6 relative bg-[#090612] overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(80,32,122,0.22),transparent_70%)]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#838CE5] mb-3">
            Background
          </p>
          <h2 className="text-4xl md:text-5xl font-medium tracking-[-0.02em] text-white">
            About{" "}
            <span className="bg-gradient-to-r from-[#D6B9FC] to-[#838CE5] bg-clip-text text-transparent">
              Me
            </span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          <div className="backdrop-blur-xl bg-[#130E22]/75 rounded-3xl p-8 md:p-10 border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.65)] hover:border-[#D6B9FC]/35 transition-all duration-500">
            <p className="text-base md:text-lg text-white/90 mb-5 leading-relaxed">
              I&apos;m a Computer Science undergraduate in Bangalore focused on
              building secure, production-ready web platforms and AI-powered
              developer tools using React, TypeScript, Node.js, and Python.
            </p>
            <p className="text-base md:text-lg text-[#9E96B8] leading-relaxed">
              I&apos;m currently looking for{" "}
              <span className="text-white font-medium">
                software engineering internships
              </span>{" "}
              and{" "}
              <span className="text-white font-medium">
                2027 full-time roles
              </span>{" "}
              where I can contribute to backend systems, APIs, and full-stack
              products.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Education */}
            <div className="backdrop-blur-xl bg-[#130E22]/75 rounded-3xl p-7 border border-white/10 hover:border-[#D6B9FC]/35 transition-all duration-500">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D6B9FC] to-[#838CE5] flex items-center justify-center shadow-[0_0_20px_rgba(214,185,252,0.22)]">
                  <GraduationCap className="text-[#090612]" size={20} />
                </div>
                <div>
                  <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#838CE5]">
                    Education
                  </p>
                  <h3 className="text-base font-semibold text-white">
                    B.E. in Computer Science
                  </h3>
                </div>
              </div>
              <p className="text-sm text-white/90 font-medium">
                Dayanand Sagar College of Engineering, Bangalore
              </p>
              <p className="text-xs text-[#D6B9FC] mt-1">
                Expected June 2027 · CGPA: 9.2
              </p>
              <p className="text-xs text-[#9E96B8] mt-3 leading-relaxed">
                Coursework: Full Stack Development, DBMS, Cloud Computing, Data
                Structures &amp; Algorithms, Computer Networks, Operating
                Systems.
              </p>
            </div>

            {/* Experience & Hackathons */}
            <div className="backdrop-blur-xl bg-[#130E22]/75 rounded-3xl p-7 border border-white/10 hover:border-[#D6B9FC]/35 transition-all duration-500">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D6B9FC] to-[#838CE5] flex items-center justify-center shadow-[0_0_20px_rgba(214,185,252,0.22)]">
                  <Award className="text-[#090612]" size={20} />
                </div>
                <div>
                  <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#838CE5]">
                    Hackathons &amp; Experience
                  </p>
                  <h3 className="text-base font-semibold text-white">
                    Team &amp; Production Builds
                  </h3>
                </div>
              </div>
              <ul className="space-y-3 text-xs text-[#9E96B8] leading-relaxed">
                <li>
                  <span className="text-white font-medium">
                    Smart India Hackathon (SIH):
                  </span>{" "}
                  Collaborated in a team to build Medi Connect, a multilingual
                  telemedicine app with AI symptom triage and e-prescriptions.
                </li>
                <li>
                  <span className="text-white font-medium">
                    Independent Full-Stack Engineering:
                  </span>{" "}
                  Designed, tested, and shipped multi-tenant APIs, async job
                  workers, and CI pipelines across Oracle Alpha, APIForge, and
                  IncidentHub.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
