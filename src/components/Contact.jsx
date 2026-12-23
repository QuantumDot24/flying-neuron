import { RiArrowRightUpLine, RiMailLine } from "@remixicon/react";
import Reveal from "./Reveal";

const Contact = () => {
  return (
    <footer className="footer" id="contact">
      <div className="wrap">
        <div className="split">
          <Reveal>
            <h2 className="h2">Let's work together</h2>
            <p className="footer-lede">
              Get in touch

I'm looking for research and engineering roles in interpretability and efficient inference. Email is the best way to reach me.
            </p>
            <div style={{ marginTop: 36 }}>
              <a href="mailto:neuroflying@gmail.com" className="btn btn-light">
                <RiMailLine className="h-4 w-4" />
                neuroflying@gmail.com
              </a>
            </div>
          </Reveal>

          <Reveal delay={100} className="footer-cols" style={{ alignContent: "start" }}>
            <div className="footer-col">
              <h4>Find me on</h4>
              <a href="https://github.com/QuantumDot24" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/angel-edgeai/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </div>
            <div className="footer-col">
              <h4>Elsewhere</h4>
              <a href={`${import.meta.env.BASE_URL}myresume.pdf`} download>
                Resume
              </a>
              <a href="#hero" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
                Back to top <RiArrowRightUpLine className="h-3 w-3" style={{ display: "inline", verticalAlign: "-1px" }} />
              </a>
            </div>
          </Reveal>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Ángel López</span>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
