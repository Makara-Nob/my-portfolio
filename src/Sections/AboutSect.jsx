function AboutSect() {
  return (
    <section id="ABOUT" className="container max-w-3xl mx-auto px-4 text-left">
      <h2 className="text-2xl font-bold text-center text-textPrimary mb-6">
        About Me
      </h2>

      <div className="rounded-xl border border-white/15 bg-black/20 backdrop-blur-sm p-6 space-y-4">
        <p className="text-sm md:text-base text-gray-200 leading-relaxed">
          I build reliable enterprise systems from the database up—turning complex business workflows into clean APIs and responsive web applications. With hands-on experience across Java, Spring Boot, Next.js, TypeScript, and relational databases, I focus on system integration, secure authentication, and maintainable backend architecture. Beyond core full-stack engineering, I also build Python-based AI microservices powered by Retrieval-Augmented Generation (RAG).
        </p>

        <div className="h-px bg-white/15" />

        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-300">
              Education
            </h3>
            <p className="text-white font-medium mt-1">
              Bachelor of Computer Science — Royal University of Phnom Penh (RUPP)
            </p>
            <p className="text-xs text-gray-300 mt-0.5">2022 – 2026</p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-300">
              Certification &amp; Languages
            </h3>
            <p className="text-xs text-gray-200 mt-1">
              CCNA: Introduction to Networks (70 hours, Cisco, 2024)
            </p>
            <p className="text-xs text-gray-200 mt-1">
              Khmer (Native) &middot; English (Professional)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSect;
