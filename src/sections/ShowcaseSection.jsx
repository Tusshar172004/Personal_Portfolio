import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const AppShowcase = () => {
  const sectionRef = useRef(null);
  const rydeRef = useRef(null);
  const libraryRef = useRef(null);
  const ycDirectoryRef = useRef(null);

  useGSAP(() => {
    // Animation for the main section
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    );

    // Animations for each app showcase
    const cards = [rydeRef.current, libraryRef.current, ycDirectoryRef.current];

    cards.forEach((card, index) => {
      gsap.fromTo(
        card,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.3 * (index + 1),
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100",
          },
        }
      );
    });
  }, []);

  return (
    <div id="work" ref={sectionRef} className="app-showcase">
      <div className="w-full">
        <div className="showcaselayout">
          <div ref={rydeRef} className="first-project-wrapper">

            <div className="image-wrapper">
              <a
                href="https://resume-builder-1-vrvy.onrender.com"
                target="_blank"
                rel="noopener noreferrer"
              >
              <img src="/images/resumebuilder.png" alt="Ryde App Interface" />
              </a>
            </div>
            <div className="text-content">
              <h2>
                An AI-powered resume builder that helps users create, edit, and enhance resumes instantly with smart content suggestions.
              </h2>
              <p className="text-white-50 md:text-xl">
                “MERN-based web app with OpenAI integration and TailwindCSS for a sleek, fast, and user-friendly experience.
              </p>
            </div>
          </div>

          <div className="project-list-wrapper overflow-hidden">
            <div className="project" ref={libraryRef}>
              <div className="image-wrapper bg-[#FFEFDB]">
                <a
                href="https://github.com/Tusshar172004/Real_Time_Code_Editor"
                target="_blank"
                rel="noopener noreferrer"
                >
                  <img
                  src="/images/codeeditor.png"
                  alt="Real-Time-Code-Editor"
                />
                </a>
                
              </div>
              <h2>Real-time-Code-Editor</h2>
            </div>

            <div className="project" ref={ycDirectoryRef}>
              <div className="image-wrapper bg-[#FFE7EB]">
                <a 
                href="https://full-stack-chat-app-1-8cjc.onrender.com"
                target="_blank"
                rel="noopener noreferrer"
                >
                  <img src="/images/chatapp.png" alt="YC Directory App" />
                </a>
                
              </div>
              <h2>Full-Stack-Chat-WebAPP</h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppShowcase;
