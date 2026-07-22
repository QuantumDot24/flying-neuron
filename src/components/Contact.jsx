import { useRef } from "react";
import {
  RiGithubFill,
  RiLinkedinBoxFill,
  RiMailFill,
  RiCodeBoxFill,
  RiArrowRightLine,
} from "@remixicon/react";

const Contact = () => {
  const contactRef = useRef(null);

  return (
    <section className="py-32 relative" id="contact" ref={contactRef}>
    
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-white mb-4 lg:text-5xl">
            Let's Work Together
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gray-400 to-gray-300 mx-auto rounded-full" />
        </div>

        {/* Description */}
        <p className="mb-12 text-lg  text-white-100 max-w-2xl mx-auto leading-relaxed">
          Whether it's optimizing kernels, building custom models, or pushing the limits of what runs on real devices—let's connect and create something that matters.
        </p>

        {/* Email CTA - Estilo Apple minimalista */}
        <a
          href="mailto:neuroflying@gmail.com"
          className="group inline-flex items-center gap-3 rounded-full bg-white text-black
                     px-8 py-4 text-lg font-medium shadow-lg shadow-white/20
                     transition-all duration-500 hover:shadow-2xl hover:shadow-white/30 hover:scale-105"
        >
          <RiMailFill className="h-6 w-6" />
          neuroflying@gmail.com
          <RiArrowRightLine className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </a>

        {/* Social links */}
        <div className="mt-20">
          <p className="mb-8  text-white-100">
            Find me on
          </p>

          <div className="flex justify-center gap-8">
            {/* GitHub */}
            <a
              href="https://github.com/QuantumDot24"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative"
              aria-label="GitHub profile"
            >
              <div className="absolute inset-0 bg-gray-400 rounded-full blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
              <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white/5 border border-white/10
                              transition-all duration-300 group-hover:border-gray-400 group-hover:bg-white/10 group-hover:scale-110">
                <RiGithubFill className="h-7 w-7  text-white-100 group-hover:text-white transition-colors" />
              </div>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/angel-edgeai/"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative"
              aria-label="LinkedIn profile"
            >
              <div className="absolute inset-0 bg-blue-400 rounded-full blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
              <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white/5 border border-white/10
                              transition-all duration-300 group-hover:border-blue-400 group-hover:bg-blue-400/10 group-hover:scale-110">
                <RiLinkedinBoxFill className="h-7 w-7  text-white-100 group-hover:text-blue-400 transition-colors" />
              </div>
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-24 pt-8">
          <p className="text-sm  text-white-100">
            © {new Date().getFullYear()} Angel Lopez. Crafted with precision and passion.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;