import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Services from "./components/Services/Services";
import Projects from "./components/Projects/Projects";
import Contact from "./components/Contact/Contact";

export default function App() {
  return (
    <main
      className="
      min-h-screen
      bg-[#E9F1FA]
      text-slate-900
      "
    >
      <Navbar />

      <Hero />

      <Services />

      <Projects />

      <Contact />
    </main>
  );
}