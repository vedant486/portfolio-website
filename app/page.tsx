import Navbar from "@/Components/navbar";
import Hero from "@/Components/Hero";
import About from "@/Components/About"
import Exploring from "@/Components/Exploring";
import Projects from "@/Components/Projects";
import Writing from "@/Components/Writing";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />  
      <Hero />
      <About />
      <Exploring />
      <Projects />
      <Writing />
    </main>
  );
}
