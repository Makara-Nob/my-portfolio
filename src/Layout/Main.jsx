import HomeSect from '../Sections/HomeSect';
import AboutSect from '../Sections/AboutSect';
import ProjectSect from '../Sections/ProjectSect';
import SkillsSect from '../Sections/SkillsSect';
import ExperienceSect from '../Sections/ExperienceSect';
import ContactSect from '../Sections/ContactSect';
import Reveal from '../Components/Reveal';

function Main() {
  return (
    <main className="mt-[5rem] flex-1">
      <HomeSect />
      <Reveal><AboutSect /></Reveal>
      <Reveal><ProjectSect /></Reveal>
      <Reveal><SkillsSect /></Reveal>
      <Reveal><ExperienceSect /></Reveal>
      <Reveal><ContactSect /></Reveal>
    </main>
  );
}

export default Main;
