import React from 'react';

const skills = [
  'HTML',
  'CSS',
  'JavaScript',
  'Java',
  'Spring',
  'Docker',
  'React JS',
  'TailwindCSS',
  'CI/CD Pipeline',
  'GIT',
  'GITHUB',
  'JWT'
];

function Skills() {
  const baseClasses =
    'bg-slate-950 text-gray-300 px-7 py-3 rounded-lg text-lg cursor-pointer shadow-md transition transform duration-300 ease-in-out hover:bg-blue-500 hover:scale-105';

  return (
    <div className="py-8">
      <div className="flex flex-wrap justify-center gap-3 py-1 mx-8">
        {skills.map((skill, index) => (
          <span key={index} className={baseClasses}>
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default Skills;
