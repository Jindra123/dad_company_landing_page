import Hero from "../components/Hero";
import About from "../components/About";
import Industries from "../components/Industries"; // New Import
import Products from "../components/Products";
import Sustainability from "../components/Sustainability"; // New Import
import Process from "../components/Process"; // New Import
import Contact from "../components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Industries />
      <Products />
      <Sustainability />
      <Process />
      <Contact />
    </>
  );
}
