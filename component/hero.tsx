import React from "react";

interface HeroReactorProps {
  title?: React.ReactNode;
  className?: string;
}

export default function HeroReactor({
  title = (
    <>
      OMNIRA
      <br />
      LABORATORY
      <br />
      SOLUTIONS
    </>
  ),
  className = "",
}: HeroReactorProps) {
  return (
    <section className={`hero-reactor-01 ${className}`}>
      <div className="reactor-scene-01" aria-hidden="true">
        <div className="reactor-glow-01" />
        <div className="reactor-orb-01">
          <div className="reactor-core-01" />
        </div>
        <div className="reactor-ring-01" />
        <div className="reactor-ring-02" />
        <div className="reactor-ring-03" />
        <div className="reactor-particles-01" />
      </div>

      <div className="hero-content-01">
        <h1 className="text-glow tracking-wide text-special-02 font-black leading-tight text-white text-4xl sm:text-6xl md:text-7xl">
          {title}
        </h1>
      </div>
    </section>
  );
}
