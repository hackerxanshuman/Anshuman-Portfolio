
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";

import {
  About,
  Skills,
  Projects,
  Journey,
  Contact,
  Footer,
} from "@/components/Sections";

import Resume from "@/components/Resume";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Journey />
      <Resume />
      <Contact />
      <Footer />
    </main>
  );
}
