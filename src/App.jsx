import Contact from "./components/Contact";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Research from "./components/Research";
import Skills from "./components/Skills";

export default function App() {
  return (
    <main className="overflow-x-hidden antialiased">
      <Navbar />
      <Hero />
      <Research />
      <Projects />
      <Skills />
      <Contact />
    </main>
  );
}
