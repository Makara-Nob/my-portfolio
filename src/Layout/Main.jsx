import { lazy, Suspense } from 'react';
import HomeSect from '../Sections/HomeSect';

const AboutSect = lazy(() => import('../Sections/AboutSect'));
const ProjectSect = lazy(() => import('../Sections/ProjectSect'));
const SkillsSect = lazy(() => import('../Sections/SkillsSect'));
const ExperienceSect = lazy(() => import('../Sections/ExperienceSect'));
const ContactSect = lazy(() => import('../Sections/ContactSect'));

function Main() {
  return (
    <main className="mt-[5rem] flex-1">
      <HomeSect />
      <Suspense fallback={null}>
        <AboutSect />
        <ProjectSect />
        <SkillsSect />
        <ExperienceSect />
        <ContactSect />
      </Suspense>
    </main>
  );
}

export default Main;
