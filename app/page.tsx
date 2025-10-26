"use client";

import Image from "next/image";
import logo from "../assets/logo.png";
import { axeAccessibilityReport } from "@/utils/axe-accessibility-report";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    axeAccessibilityReport();
  }, []);

  return (
    <>
      <header className="flex items-center justify-between">
        <Image src={logo} width={80} alt="Girardi" />

        <nav>
          <a href="">Mauricio</a>
        </nav>
      </header>

      <main className="space-y-5 mt-8">
        <h1>Desenvolvendo uma web acessível</h1>
        <h2>Lorem ipsum dolor sit amet consectetur adipisicing elit.</h2>
        <article>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia
          voluptates quo maxime rem autem asperiores cumque iure id quam?
          Exercitationem eos ea optio illum placeat suscipit deserunt, beatae
          harum asperiores.
        </article>
        <article>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit.
          Exercitationem animi voluptatum, nobis harum, alias minus commodi est
          eum ipsam quam doloribus laudantium voluptatem quos a modi blanditiis
          vel nesciunt facilis!
        </article>

        <h3>O que é acessibilidade, afinal?</h3>
      </main>
    </>
  );
}
