import Profile from "../Components/Profile";
import SocialMedia from "../Components/SocialMedia";

function HomeSect() {
  return (
    <section
      className="container min-h-[65vh] sm:min-h-[75vh] mx-auto px-4 py-4 sm:py-8 mb-4 sm:mb-8 flex flex-col justify-center"
      id="HOME"
    >
      <div className="flex flex-col items-center space-y-5 sm:space-y-8">
        <Profile />
        <div className="w-full text-textPrimary mt-1 flex flex-col items-center">
          <span className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-medium text-blue-200 bg-blue-500/10 border border-blue-400/25 px-3 py-1 rounded-full mb-3">
            <span
              className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"
              aria-hidden="true"
            />
            Software Engineer &middot; Phnom Penh, Cambodia
          </span>
          <h1 className="font-bold text-2xl text-center sm:text-3xl lg:text-4xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-blue-200 bg-clip-text text-transparent">
            Hi, I&apos;m Nob Makara.
          </h1>
          <p className="mt-2.5 text-center text-sm sm:text-base md:text-lg text-gray-300 tracking-wide leading-relaxed max-w-2xl mx-auto px-2">
            <span className="font-semibold text-white">
              Full-Stack Developer & Software Engineer
            </span>{" "}
            — building enterprise web applications and backend services,
            currently exploring AI and LLMs.{" "}
          </p>
        </div>
        <SocialMedia />
      </div>
    </section>
  );
}

export default HomeSect;
