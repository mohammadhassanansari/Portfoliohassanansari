import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Navbar from "@/components/Navbar";
import SocialDock from "@/components/SocialDock";

export default function Home() {
  return (
    <main className="bg-[#050505] selection:bg-[#0070f3]/30 selection:text-[#0070f3]">
      <Navbar />
      <SocialDock />
      {/* Scroll-linked video sequence and parallax overlay */}
      <Experience />

      {/* Works grid below the sequence */}
      <Projects />
    </main>
  );
}
