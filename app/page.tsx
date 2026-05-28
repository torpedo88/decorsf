import { Experience } from "@/components/Experience";
import { Loader } from "@/components/Loader";
import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Portfolio } from "@/components/sections/Portfolio";
import { About } from "@/components/sections/About";
import { Reviews } from "@/components/sections/Reviews";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Loader />
      <Experience />
      <Nav />
      <main className="relative z-0">
        <Hero />
        <Services />
        <Portfolio />
        <About />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
