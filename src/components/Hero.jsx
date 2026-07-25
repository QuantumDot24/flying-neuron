import { useRef, useEffect } from "react";
import {
  RiDownloadLine,
  RiGithubFill,
  RiLinkedinFill,
  RiArrowRightUpLine,
} from "@remixicon/react";
import { PROFILE } from "../constants";

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const timer = setTimeout(() => el.classList.add("animate-fadeIn"), 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 py-20 text-center opacity-0"
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)",
        }}
      />

      {/* Central radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(99,102,241,0.07) 0%, rgba(99,102,241,0.02) 40%, transparent 70%)",
        }}
      />

      {/* Nombre */}
      <h1
        className="mb-6 text-6xl font-bold tracking-tight text-white sm:text-7xl lg:text-7xl"
        style={{ letterSpacing: "-0.03em" }}
      >
        {PROFILE.name}
      </h1>

      {/* Role */}
      <h2
        className="mb-8 text-2xl font-semibold sm:text-3xl lg:text-2xl"
        style={{
          background: "linear-gradient(135deg, #e5e7eb 0%, #9ca3af 50%, #6b7280 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        {PROFILE.role}
      </h2>

      {/* Divider */}
      <div className="w-12 h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent mx-auto mb-8" />

      {/* Subheading */}
      <p className="mb-14 max-w-2xl text-base leading-relaxed  text-white-100 sm:text-lg">
        {PROFILE.subheading}
      </p>

      {/* CTAs */}
      <div className="flex flex-wrap gap-3 justify-center">
        {/* Primary CTA */}
        <a
          href={`${import.meta.env.BASE_URL}myresume.pdf`}
          download
          className="group flex items-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold text-black
                     transition-all duration-300 hover:scale-105 hover:shadow-xl"
          style={{
            background: "linear-gradient(135deg, #f3f4f6, #e5e7eb)",
            boxShadow: "0 0 30px rgba(255,255,255,0.1)",
          }}
        >
          <RiDownloadLine className="h-4 w-4" />
          Download Resume
          <RiArrowRightUpLine className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>

        {/* LinkedIn */}
        <a
          href="https://linkedin.com/in/angel-edgeai"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2.5 rounded-full px-6 py-3 text-sm font-medium text-gray-300
                     transition-all duration-300 hover:text-white hover:scale-105"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.10)",
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = "rgba(59,130,246,0.5)";
            e.currentTarget.style.background = "rgba(59,130,246,0.08)";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.10)";
            e.currentTarget.style.background = "rgba(255,255,255,0.04)";
          }}
        >
          <RiLinkedinFill className="h-4 w-4" />
          LinkedIn
        </a>

        {/* GitHub */}
        <a
          href="https://github.com/QuantumDot24"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2.5 rounded-full px-6 py-3 text-sm font-medium text-gray-300
                     transition-all duration-300 hover:text-white hover:scale-105"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.10)",
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)";
            e.currentTarget.style.background = "rgba(255,255,255,0.08)";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.10)";
            e.currentTarget.style.background = "rgba(255,255,255,0.04)";
          }}
        >
          <RiGithubFill className="h-4 w-4" />
          GitHub
        </a>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
        <span className="text-[10px] uppercase tracking-widest text-gray-500">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-gray-500 to-transparent animate-pulse" />
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </section>
  );
};

export default Hero;