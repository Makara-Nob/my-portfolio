import Profile from '../Components/Profile';
import SocialMedia from '../Components/SocialMedia';

function HomeSect() {
  return (
    <section
      className="container min-h-[65vh] sm:min-h-[75vh] mx-auto px-4 py-4 sm:py-8 mb-4 sm:mb-8 flex flex-col justify-center"
      id="HOME"
    >
      <div className="flex flex-col items-center space-y-5 sm:space-y-8">
        <Profile />
        <div className="w-full text-textPrimary mt-1">
          <h1 className="font-bold text-xl text-center sm:text-2xl lg:text-4xl">
            Hi, I&apos;m Nob Makara.
          </h1>
          <p className="mt-2 text-center text-sm sm:text-base md:text-xl text-gray-200 tracking-wide leading-relaxed max-w-2xl mx-auto px-2">
            <span className="italic font-bold text-white">Full-Stack Developer</span> — building enterprise web applications, backend services, and Python RAG AI systems.
          </p>
        </div>
        <SocialMedia />
      </div>
    </section>
  );
}

export default HomeSect;
