import GlowOverlay from "@/components/GlowOverlay";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative bg-black min-h-screen">
      <GlowOverlay />
      <Navbar />
      <Hero />
      <Manifesto />
      <Projects />
      <Footer />
    </main>
  );
}
