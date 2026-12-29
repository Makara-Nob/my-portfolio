import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

const navs = [
  { name: "Home", id: "HOME" },
  { name: "About", id: "ABOUT" },
  { name: "Projects", id: "PROJECT" },
  { name: "Skills", id: "SKILL" },
  { name: "Experience", id: "EXPERIENCE" },
  { name: "Contact", id: "CONTACT" },
];

function Navbar() {
  const [activeSection, setActiveSection] = useState("HOME");
  const sectionRefs = useRef({});
  const isClickScrolling = useRef(false);
  const scrollTimeoutRef = useRef(null);

  useEffect(() => {
    const updateSections = () => {
      navs.forEach(({ id }) => {
        sectionRefs.current[id] = document.getElementById(id);
      });
    };

    updateSections();

    const handleScroll = () => {
      if (isClickScrolling.current) return;

      const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 20;

      let currentSection = "HOME";

      if (isAtBottom) {
        currentSection = "CONTACT";
      } else {
        navs.forEach(({ id }) => {
          const section =
            sectionRefs.current[id] || document.getElementById(id);
          if (section && section.getBoundingClientRect().top <= 180) {
            currentSection = id;
          }
        });
      }

      setActiveSection((prev) => {
        if (prev !== currentSection) {
          localStorage.setItem("activeSection", currentSection);
        }
        return currentSection;
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, []);

  const handleClick = (id) => {
    isClickScrolling.current = true;
    if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);

    setActiveSection(id);
    localStorage.setItem("activeSection", id);

    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    const finishClickScroll = () => {
      isClickScrolling.current = false;
      window.removeEventListener("scrollend", finishClickScroll);
    };

    window.addEventListener("scrollend", finishClickScroll, { once: true });
    scrollTimeoutRef.current = setTimeout(finishClickScroll, 900);
  };

  return (
    <nav className="w-[calc(100%-1rem)] max-w-[40rem] justify-center text-[11px] sm:text-[13px] fixed top-2 md:top-3 left-1/2 -translate-x-1/2 bg-[#090d16]/80 border border-white/10 px-1.5 sm:px-2 py-2 md:py-3 rounded-full flex backdrop-blur-md z-50 shadow-xl transition-all duration-500">
      <div className="relative flex flex-nowrap items-center justify-center gap-0.5 sm:gap-1.5 md:gap-3">
      {navs.map(({ name, id }) => (
          <div key={id} className="relative shrink-0">
            {activeSection === id && (
              <motion.div
                className="absolute inset-[-2px] md:inset-[-5px] rounded-3xl bg-[#37393da8] opacity-90 scale-105"
                layoutId="activeNav"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}

            <button
              onClick={() => handleClick(id)}
              className={`relative px-2 py-1.5 sm:px-3 md:px-4 md:py-2 rounded-3xl whitespace-nowrap transition-all duration-300 ease-in-out ${
                activeSection === id
                  ? "text-white font-bold scale-105 opacity-100"
                  : "text-[#808080] hover:text-gray-300 opacity-60 scale-100"
              }`}
            >
              {name}
    </button>
  </div>
))}

      </div>
    </nav>
  );
}

export default Navbar;