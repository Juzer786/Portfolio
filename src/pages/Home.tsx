import Navbar from "../components/layout/Navbar";


import Hero from "../components/hero/Hero";
import About from "../components/about/About";
import Skills from "../components/skills/Skills";
import Projects from "../components/projects/Projects";
import Journey from "../components/experience/Experience";
import Education from "../components/education/Education";
import Contact from "../components/contact/Contact";
import PageTransition from "../components/PageTransition";
const Home = () => {
  return (
    <>
      <Navbar />

      <PageTransition>
      <Hero />
      </PageTransition>

      <PageTransition>
      <About />
      </PageTransition>

      <PageTransition>
      <Skills />
      </PageTransition>
      
      <PageTransition>
      <Projects />
      </PageTransition>
      
      <Journey />
      <Education />
      <Contact />

 
    </>
  );
};

export default Home;

