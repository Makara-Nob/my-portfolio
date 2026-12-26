import Profile from '../Components/Profile';
import SocialMedia from '../Components/SocialMedia';

function HomeSect() {
  return (
    <section
      className="container min-h-[80vh] mx-auto px-4 py-8 mb-10 grid-cols-1"
      id="HOME"
    >
      <div className="flex flex-col items-center space-y-8">
        <Profile />
        <div className="w-full text-textPrimary text-lg mt-2">
          <h1 className="font-bold text-2xl text-center md:text-2xl lg:text-4xl">
            Hi, I&apos;m Nob Makara.
          </h1>
          <p className="mt-2 text-center md:text-xl tracking-wide leading-relaxed max-w-2xl mx-auto">
            <span className="italic font-bold">Full-Stack Developer</span> — building enterprise web applications, backend services, and Python RAG AI systems.
          </p>
        </div>
        <SocialMedia />
      </div>
    </section>
  );
}

export default HomeSect;
