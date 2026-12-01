import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Solutions } from "@/components/sections/Solutions";
import { Approach } from "@/components/sections/Approach";
import { Ecosystem } from "@/components/sections/Ecosystem";
import { Projects } from "@/components/sections/Projects";
import { Differentials } from "@/components/sections/Differentials";
import { Manifesto } from "@/components/sections/Manifesto";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Solutions />
      <Approach />
      <Ecosystem />
      <Projects />
      <Differentials />
      <Manifesto />
      <Contact />
    </>
  );
}
