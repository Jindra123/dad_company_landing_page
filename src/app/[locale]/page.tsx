'use client'

import About from "../../components/About";
import Contact from "../../components/Contact";
import Hero from "../../components/Hero";
import Industries from "../../components/Industries";
import Process from "../../components/Process";
import Products from "../../components/Products";
import Sustainability from "../../components/Sustainability";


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
