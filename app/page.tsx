import ParticlesBackground from "@/components/particles-background";
import Navbar from "@/components/nav";
import { Hero, Skills, Projects, Contact } from "@/components/sections";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <ParticlesBackground />
      <Navbar />
      <div className="flex flex-col gap-10 pb-20">
        <Hero />
        <Skills />
        <Projects />
        <Contact />
      </div>
      <footer className="text-center text-sm text-muted-foreground py-6 border-t border-white/5">
        © 2025 Cosmo Li.
      </footer>
    </main>
  );
}