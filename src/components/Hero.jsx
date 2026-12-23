import { RiArrowRightUpLine, RiDownloadLine } from "@remixicon/react";
import { PROFILE } from "../constants";

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div className="fade-up">
            <h1 className="display hero-title">{PROFILE.headline}</h1>
          </div>

          <div className="fade-up" style={{ animationDelay: "0.15s" }}>
            <p className="lede">{PROFILE.subheading}</p>

            <div className="hero-actions">
              <a
                href={`${import.meta.env.BASE_URL}myresume.pdf`}
                download
                className="btn btn-dark"
              >
                <RiDownloadLine className="h-4 w-4" />
                Download Resume
              </a>
              <a
                href="https://linkedin.com/in/angel-edgeai"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                LinkedIn
                <RiArrowRightUpLine className="h-4 w-4" />
              </a>
              <a
                href="https://github.com/QuantumDot24"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                GitHub
                <RiArrowRightUpLine className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
