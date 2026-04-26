import Navbar        from "@/components/Navbar";
import Hero          from "@/components/Hero";
import About         from "@/components/About";
import TechStack     from "@/components/TechStack";
import Work          from "@/components/Work";
import Contact       from "@/components/Contact";
import Footer        from "@/components/Footer";
import ClientEffects from "@/components/ClientEffects";

export default function Home() {
  return (
    <main>
      <ClientEffects />
      <Navbar />
      <Hero />
      <About />
      <TechStack />
      <Work />
      <Contact />
      <Footer />
    </main>
  );
}
