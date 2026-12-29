import { motion } from "framer-motion";
import javaIcon from "../assets/skills/java.svg";
import csharpIcon from "../assets/skills/csharp.svg";
import jsIcon from "../assets/skills/javascript.svg";
import tsIcon from "../assets/skills/typescript.svg";
import pythonIcon from "../assets/skills/python.svg";
import sqlIcon from "../assets/skills/sql.svg";
import htmlIcon from "../assets/skills/html.svg";
import cssIcon from "../assets/skills/css.svg";
import springBootIcon from "../assets/skills/spring-boot.svg";
import dotnetIcon from "../assets/skills/dotnet.svg";
import nextjsIcon from "../assets/skills/nextjs.svg";
import reactIcon from "../assets/skills/react.svg";
import nodejsIcon from "../assets/skills/nodejs.svg";
import flutterIcon from "../assets/skills/flutter.svg";
import reduxIcon from "../assets/skills/redux.svg";
import tailwindIcon from "../assets/skills/tailwindcss.svg";
import radixIcon from "../assets/skills/radixui.svg";
import zodIcon from "../assets/skills/zod.svg";
import postgresIcon from "../assets/skills/postgresql.svg";
import oracleIcon from "../assets/skills/oracle.svg";
import mysqlIcon from "../assets/skills/mysql.svg";
import camdxIcon from "../assets/skills/camdx.svg";
import restApiIcon from "../assets/skills/rest-api.svg";
import soapIcon from "../assets/skills/soap.svg";
import telegramIcon from "../assets/skills/telegram.svg";
import apachePoiIcon from "../assets/skills/apache-poi.svg";
import gitIcon from "../assets/skills/git.svg";
import githubIcon from "../assets/skills/github.svg";
import dockerIcon from "../assets/skills/docker.svg";
import nginxIcon from "../assets/skills/nginx.svg";

const SKILL_GROUPS = [
  {
    label: "Languages",
    accent: "bg-amber-400",
    items: [
      { name: "Java", icon: javaIcon },
      { name: "C#", icon: csharpIcon },
      { name: "JavaScript", icon: jsIcon },
      { name: "TypeScript", icon: tsIcon },
      { name: "Python", icon: pythonIcon },
      { name: "SQL", icon: sqlIcon },
      { name: "HTML", icon: htmlIcon },
      { name: "CSS", icon: cssIcon },
    ],
  },
  {
    label: "Frameworks & Libraries",
    accent: "bg-blue-400",
    items: [
      { name: "Spring Boot", icon: springBootIcon },
      { name: ".NET", icon: dotnetIcon },
      { name: "Next.js", icon: nextjsIcon },
      { name: "React.js", icon: reactIcon },
      { name: "Node.js", icon: nodejsIcon },
      { name: "Flutter", icon: flutterIcon },
      { name: "Redux Toolkit", icon: reduxIcon },
      { name: "Tailwind CSS", icon: tailwindIcon },
      { name: "Radix UI", icon: radixIcon },
      { name: "Zod", icon: zodIcon },
    ],
  },
  {
    label: "Databases",
    accent: "bg-emerald-400",
    items: [
      { name: "PostgreSQL", icon: postgresIcon },
      { name: "Oracle DWH", icon: oracleIcon },
      { name: "MySQL", icon: mysqlIcon },
    ],
  },
  {
    label: "Integrations & Tools",
    accent: "bg-purple-400",
    items: [
      { name: "CAMDX", icon: camdxIcon },
      { name: "REST APIs", icon: restApiIcon },
      { name: "SOAP", icon: soapIcon },
      { name: "Telegram Bot API", icon: telegramIcon },
      { name: "Apache POI", icon: apachePoiIcon },
      { name: "Git", icon: gitIcon },
      { name: "GitHub", icon: githubIcon },
      { name: "Docker", icon: dockerIcon },
      { name: "Nginx", icon: nginxIcon },
    ],
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 22, scale: 0.98 },
  visible: (idx) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.4,
      delay: idx * 0.08,
      ease: 'easeOut',
      when: 'beforeChildren',
      staggerChildren: 0.035,
    },
  }),
};

const tileVariants = {
  hidden: { opacity: 0, y: 10, scale: 0.92 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 320, damping: 24 },
  },
};

function SkillsSect() {
  return (
    <section id="SKILL" className="container max-w-4xl mx-auto px-4 text-left">
      <h2 className="text-xl sm:text-2xl font-bold text-center text-textPrimary mb-4 sm:mb-6">
        Technical Skills
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SKILL_GROUPS.map((group, groupIdx) => (
          <motion.div
            key={group.label}
            custom={groupIdx}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="rounded-xl border border-white/15 bg-black/40 sm:bg-black/25 sm:backdrop-blur-sm p-4 sm:p-5 flex flex-col gap-3.5 hover:border-white/25 transition-colors"
          >
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span
                  className={`w-2 h-2 rounded-full ${group.accent}`}
                  aria-hidden="true"
                />
                <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-200">
                  {group.label}
                </h3>
              </div>
              <span className="text-[11px] font-medium text-gray-400 bg-white/5 border border-white/10 px-2 py-0.5 rounded-full">
                {group.items.length}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
              {group.items.map(({ name, icon }) => (
                <motion.div
                  key={name}
                  variants={tileVariants}
                  whileHover={{ y: -2, scale: 1.03 }}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.06] px-2.5 py-2 sm:hover:bg-white/15 sm:hover:border-white/25 transition-colors duration-200"
                >
                  <span className="w-6 h-6 rounded-md bg-black/30 border border-white/10 flex items-center justify-center shrink-0">
                    <img
                      src={icon}
                      alt={`${name} logo`}
                      loading="lazy"
                      decoding="async"
                      className="w-4 h-4 object-contain"
                    />
                  </span>
                  <span className="text-xs font-medium text-gray-100 truncate">
                    {name}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default SkillsSect;
