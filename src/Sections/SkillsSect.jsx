import javaIcon from '../assets/skills/java.svg';
import csharpIcon from '../assets/skills/csharp.svg';
import jsIcon from '../assets/skills/javascript.svg';
import tsIcon from '../assets/skills/typescript.svg';
import pythonIcon from '../assets/skills/python.svg';
import sqlIcon from '../assets/skills/sql.svg';
import htmlIcon from '../assets/skills/html.svg';
import cssIcon from '../assets/skills/css.svg';
import springBootIcon from '../assets/skills/spring-boot.svg';
import dotnetIcon from '../assets/skills/dotnet.svg';
import nextjsIcon from '../assets/skills/nextjs.svg';
import reactIcon from '../assets/skills/react.svg';
import nodejsIcon from '../assets/skills/nodejs.svg';
import flutterIcon from '../assets/skills/flutter.svg';
import reduxIcon from '../assets/skills/redux.svg';
import tailwindIcon from '../assets/skills/tailwindcss.svg';
import radixIcon from '../assets/skills/radixui.svg';
import zodIcon from '../assets/skills/zod.svg';
import postgresIcon from '../assets/skills/postgresql.svg';
import oracleIcon from '../assets/skills/oracle.svg';
import mysqlIcon from '../assets/skills/mysql.svg';
import camdxIcon from '../assets/skills/camdx.svg';
import restApiIcon from '../assets/skills/rest-api.svg';
import soapIcon from '../assets/skills/soap.svg';
import telegramIcon from '../assets/skills/telegram.svg';
import apachePoiIcon from '../assets/skills/apache-poi.svg';
import gitIcon from '../assets/skills/git.svg';
import githubIcon from '../assets/skills/github.svg';
import dockerIcon from '../assets/skills/docker.svg';
import nginxIcon from '../assets/skills/nginx.svg';

const SKILL_GROUPS = [
  {
    label: 'Languages',
    items: [
      { name: 'Java', icon: javaIcon },
      { name: 'C#', icon: csharpIcon },
      { name: 'JavaScript', icon: jsIcon },
      { name: 'TypeScript', icon: tsIcon },
      { name: 'Python', icon: pythonIcon },
      { name: 'SQL', icon: sqlIcon },
      { name: 'HTML', icon: htmlIcon },
      { name: 'CSS', icon: cssIcon },
    ],
  },
  {
    label: 'Frameworks & Libraries',
    items: [
      { name: 'Spring Boot', icon: springBootIcon },
      { name: '.NET', icon: dotnetIcon },
      { name: 'Next.js (14+)', icon: nextjsIcon },
      { name: 'React.js', icon: reactIcon },
      { name: 'Node.js', icon: nodejsIcon },
      { name: 'Flutter', icon: flutterIcon },
      { name: 'Redux Toolkit', icon: reduxIcon },
      { name: 'Tailwind CSS', icon: tailwindIcon },
      { name: 'Radix UI', icon: radixIcon },
      { name: 'Zod', icon: zodIcon },
    ],
  },
  {
    label: 'Databases',
    items: [
      { name: 'PostgreSQL', icon: postgresIcon },
      { name: 'Oracle DWH', icon: oracleIcon },
      { name: 'MySQL', icon: mysqlIcon },
    ],
  },
  {
    label: 'Integrations & Tools',
    items: [
      { name: 'CAMDX', icon: camdxIcon },
      { name: 'REST APIs', icon: restApiIcon },
      { name: 'SOAP', icon: soapIcon },
      { name: 'Telegram Bot API', icon: telegramIcon },
      { name: 'Apache POI', icon: apachePoiIcon },
      { name: 'Git', icon: gitIcon },
      { name: 'GitHub', icon: githubIcon },
      { name: 'Docker', icon: dockerIcon },
      { name: 'Nginx', icon: nginxIcon },
    ],
  },
];

function SkillsSect() {
  return (
    <section id="SKILL" className="container max-w-3xl mx-auto px-4 text-left">
      <h2 className="text-2xl font-bold text-center text-textPrimary mb-6">
        Technical Skills
      </h2>

      <div className="rounded-xl border border-white/15 bg-black/20 backdrop-blur-sm p-5 flex flex-col gap-5">
        {SKILL_GROUPS.map((group) => (
          <div key={group.label} className="flex flex-col gap-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-300">
              {group.label}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map(({ name, icon }) => (
                <span
                  key={name}
                  className="inline-flex items-center gap-2 text-xs font-medium text-gray-200 bg-white/10 border border-white/15 px-3 py-1.5 rounded-full hover:bg-white/15 transition-colors"
                >
                  <img
                    src={icon}
                    alt={`${name} logo`}
                    className="w-4 h-4 object-contain shrink-0"
                  />
                  {name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SkillsSect;
