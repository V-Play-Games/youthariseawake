import type { ReactNode } from 'react';

interface PageHeroProps {
  title: string;
  subtitle: ReactNode;
}

export function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <section
      className="relative min-h-[300px] h-[45vh] flex items-center text-text-light bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          "linear-gradient(135deg, rgba(16, 28, 54, 0.85) 40%, rgba(10, 18, 38, 0.5)), url('/img/backgrounds/yuva_2024.jpg')",
      }}
    >
      <div className="w-full max-w-[1200px] mx-auto px-6">
        <h1 className="text-white text-[2.25rem] md:text-[3rem] font-extrabold mb-2">
          {title}
        </h1>
        <div className="text-[1.35rem] text-gold font-display font-semibold">
          {subtitle}
        </div>
      </div>
    </section>
  );
}
