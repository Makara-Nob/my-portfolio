import { FaGraduationCap, FaCertificate, FaLanguage, FaCode } from 'react-icons/fa';
import ruppLogo from '../assets/rupp-logo.png';

const FOCUS_AREAS = [
  'Enterprise Web & Banking',
  'REST APIs & Integrations',
  'Python RAG & Applied AI',
];

function AboutSect() {
  return (
    <section id="ABOUT" className="container max-w-4xl mx-auto px-4 text-left">
      <h2 className="text-xl sm:text-2xl font-bold text-center text-textPrimary mb-4 sm:mb-6">
        About Me
      </h2>

      <div className="flex flex-col gap-4">
        {/* Main Bio Card */}
        <div className="rounded-xl border border-white/15 bg-black/25 backdrop-blur-sm p-4 sm:p-6 space-y-4 hover:border-white/25 transition-colors">
          <div className="flex items-center gap-2 pb-2 border-b border-white/10">
            <span className="w-7 h-7 rounded-lg bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-blue-300 shrink-0">
              <FaCode className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-200">
              Profile Summary
            </h3>
          </div>

          <p className="text-sm sm:text-base text-gray-200 leading-relaxed">
            I build reliable enterprise systems from the database up—turning complex business workflows into clean APIs and responsive web applications. With hands-on experience across Java, Spring Boot, Next.js, TypeScript, and relational databases, I focus on system integration, secure authentication, and maintainable backend architecture. Beyond core full-stack engineering, I also build Python-based AI microservices powered by Retrieval-Augmented Generation (RAG).
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {FOCUS_AREAS.map((area) => (
              <span
                key={area}
                className="text-[11px] sm:text-xs font-medium text-blue-200 bg-blue-500/10 border border-blue-400/25 px-2.5 py-1 rounded-full"
              >
                {area}
              </span>
            ))}
          </div>
        </div>

        {/* Education & Credentials Bento Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-white/15 bg-black/25 backdrop-blur-sm p-4 sm:p-5 flex flex-col gap-3 hover:border-white/25 transition-colors">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-300 shrink-0">
                  <FaGraduationCap className="w-4 h-4" aria-hidden="true" />
                </span>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-200">
                  Education
                </h3>
              </div>
              <span className="text-[11px] font-medium text-emerald-200 bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 rounded-full">
                2022 – 2026
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/95 border border-white/20 p-0.5 flex items-center justify-center shrink-0 overflow-hidden">
                <img
                  src={ruppLogo}
                  alt="Royal University of Phnom Penh (RUPP) logo"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  Bachelor of Computer Science
                </p>
                <p className="text-xs text-gray-300 mt-0.5">
                  Royal University of Phnom Penh (RUPP)
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-white/15 bg-black/25 backdrop-blur-sm p-4 sm:p-5 flex flex-col gap-3 hover:border-white/25 transition-colors">
            <div className="flex items-center gap-2 pb-2 border-b border-white/10">
              <span className="w-7 h-7 rounded-lg bg-purple-500/15 border border-purple-400/30 flex items-center justify-center text-purple-300 shrink-0">
                <FaCertificate className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-200">
                Certification &amp; Languages
              </h3>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs sm:text-sm text-gray-200">
                <span className="font-medium text-white">CCNA:</span> Introduction to Networks (70 hours, Cisco, 2024)
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <FaLanguage className="w-4 h-4 text-gray-300 shrink-0" aria-hidden="true" />
                <span className="text-xs text-gray-200 bg-white/10 border border-white/15 px-2.5 py-0.5 rounded-full">
                  Khmer &middot; Native
                </span>
                <span className="text-xs text-gray-200 bg-white/10 border border-white/15 px-2.5 py-0.5 rounded-full">
                  English &middot; Intermediate
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSect;
