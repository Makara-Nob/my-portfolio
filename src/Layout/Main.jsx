import HomeSect from '../Sections/HomeSect';
import AboutSect from '../Sections/AboutSect';
import ProjectSect from '../Sections/ProjectSect';
import SkillsSect from '../Sections/SkillsSect';
import ExperienceSect from '../Sections/ExperienceSect';
import ContactSect from '../Sections/ContactSect';

function Main() {
  return (
    <main className="mt-[5rem] flex-1">
      <HomeSect />
      <AboutSect />
      <ProjectSect />
      <SkillsSect />
      <ExperienceSect />
      <ContactSect />
    </main>
  );
}

export default Main;
