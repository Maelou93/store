"use client";

import { useHomePageConfig } from "@/hooks/useHomePageConfig";
import Image from "next/image";
import BlackFridayVisual from "./black-friday-visual";

export default function Hero() {
  const { config, isLoading } = useHomePageConfig();

  if (isLoading) {
    return (
      <section className="relative">
        <div className="relative h-[90vh] overflow-hidden bg-zinc-900 animate-pulse" />
      </section>
    );
  }

  return (
    <section className="relative">
      <div className="relative h-[90vh] overflow-hidden bg-zinc-950">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src={config.homepage_hero_image}
            alt="Collection streetwear"
            fill
            className="object-cover object-center opacity-60"
            priority
            quality={95}
          />
          {/* Gradient overlay streetwear */}
        </div>

        {/* Visuel Black Friday */}
        <BlackFridayVisual />

        {/* Titre de page (invisible, conservé pour l'accessibilité et le SEO) */}
        <h1 className="sr-only">Black Friday</h1>
      </div>
    </section>
  );
}
