"use client";

import { useHomePageConfig } from "@/hooks/useHomePageConfig";
import Image from "next/image";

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

        {/* Content */}
        <div className="relative z-10 h-full flex items-center justify-center px-4">
          <div className="flex flex-col items-center text-center gap-5 md:gap-7">
            {/* Tag */}
            <div className="flex items-center gap-3 md:gap-4">
              <span className="w-8 md:w-14 h-px bg-[#E8D9C5]" />
              <span className="text-[#E8D9C5] text-[10px] md:text-xs font-bold tracking-[0.4em] uppercase">
                Collection
              </span>
              <span className="w-8 md:w-14 h-px bg-[#E8D9C5]" />
            </div>

            {/* Main heading */}
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-white leading-none uppercase tracking-[0.08em] drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
              {config.homepage_hero_title}
            </h1>

            {/* Accent */}
            <div className="flex items-center gap-2">
              <span className="w-10 h-0.5 bg-[#E8D9C5]" />
              <span className="w-1.5 h-1.5 rotate-45 bg-[#E8D9C5]" />
              <span className="w-10 h-0.5 bg-[#E8D9C5]" />
            </div>
          </div>
        </div>

        {/* Side text decoration */}
        <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-3 z-10">
          <div className="w-0.5 h-20 bg-gradient-to-b from-transparent to-[#493A2E]" />
          <span className="text-zinc-500 text-xs font-bold tracking-[0.4em] uppercase [writing-mode:vertical-rl]">
            NEW COLLECTION
          </span>
        </div>
      </div>
    </section>
  );
}
