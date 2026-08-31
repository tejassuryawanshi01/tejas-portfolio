import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Skills from "./components/Skills";
import Publication from "./components/Publication";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import ScrollProgress from "./components/ScrollProgress";
import { ThemeProvider } from "./components/ThemeProvider";
import PortfolioGuide from "./components/PortfolioGuide";

function App() {
  return (
    <ThemeProvider>
      <div className="site-shell">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Publication />
        <section id="credentials" className="scroll-mt-24">
          <Education />
          <Certifications />
        </section>
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <PortfolioGuide />
      </div>
    </ThemeProvider>
  );
}

export default App;
