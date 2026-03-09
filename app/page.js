import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { MouseOrb, PageLoader, Divider } from "./components/UI";

export default function Home() {
  return (
    <>
      <PageLoader />
      <MouseOrb />
      <Navbar />

      <main>
        <Hero />
        <Divider />
        <About />
        <Divider />
        <Projects />
        <Divider />
        <Skills />
        <Divider />
        <Experience />
        <Divider />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
