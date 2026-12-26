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

  useEffect(() => {
    const updateSections = () => {
      navs.forEach(({ id }) => {
        sectionRefs.current[id] = document.getElementById(id);
      });
    };

    updateSections();

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 20;

      let currentSection = "HOME";

      if (isAtBottom) {
        currentSection = "CONTACT";
      } else {
        Object.entries(sectionRefs.current).forEach(([id, section]) => {
          if (section && section.offsetTop <= scrollPosition) {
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
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  
  const handleClick = (id) => {
    setActiveSection(id);
    localStorage.setItem("activeSection", id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="w-[calc(100%-1rem)] max-w-[40rem] justify-center text-[11px] sm:text-[13px] fixed top-2 md:top-3 left-1/2 -translate-x-1/2 bg-[#030712BF] bg-opacity-80 px-1.5 sm:px-2 py-2 md:py-3 rounded-full flex backdrop-blur-md z-50 shadow-lg transition-all duration-500">
      <div className="relative flex flex-nowrap items-center justify-center gap-0.5 sm:gap-1.5 md:gap-3">
      {navs.map(({ name, id }) => (
          <div key={id} className="relative shrink-0">
            {activeSection === id && (
              <motion.div
                className="absolute inset-[-2px] md:inset-[-5px] rounded-3xl bg-[#37393da8] opacity-90 scale-105"
                layoutId="activeNav"
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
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