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

        <div className="max-w-3xl mx-auto">
          <div className="backdrop-blur-xl bg-[#130E22]/75 rounded-3xl p-8 md:p-12 border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.65)] hover:border-[#D6B9FC]/35 transition-all duration-500">
            <p className="text-base md:text-lg text-white/90 mb-6 leading-relaxed">
              I&apos;m a passionate full-stack developer with a keen eye for design
              and a love for creating seamless user experiences. With strong
              experience across the MERN stack and modern frontend tooling, I
              bring ideas to life through clean, maintainable code.
            </p>
            <p className="text-base md:text-lg text-[#9E96B8] leading-relaxed">
              My journey in web development started with a curiosity about how
              systems work under the hood, and has evolved into building
              scalable, secure, and visually refined web applications—from
              role-based incident platforms to AI-assisted tools.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
