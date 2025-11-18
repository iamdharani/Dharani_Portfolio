import { ArrowDown } from "lucide-react";
import { useState, useEffect } from "react";

export const HeroSection = () => {
  const text = "Software Engineer";
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let typingSpeed = isDeleting ? 60 : 120;

    let timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(text.substring(0, index + 1));
        setIndex((prev) => prev + 1);

        if (index + 1 === text.length) {
          setTimeout(() => setIsDeleting(true), 1000);
        }
      } else {
        setDisplayText(text.substring(0, index - 1));
        setIndex((prev) => prev - 1);

        if (index - 1 === 0) {
          setIsDeleting(false);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [index, isDeleting]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4"
    >
      <div className="container max-w-4xl mx-auto text-center z-10 pb-32">

        <div className="flex flex-col items-center space-y-6">

          {/* PROFILE IMAGE */}
          <div className="rounded-full p-1 bg-gradient-to-r from-primary to-pink-600 w-fit">
            <img
            src="/dharani.png"
            alt="Dharani"
            className="
              w-40 h-40 rounded-full object-cover
              border-0.5 border-transparent shadow-lg
              opacity-0 animate-fade-in"
            />
          </div>

          {/* HEADING */}
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            <span className="opacity-0 animate-fade-in-delay-1">Hi, I'm</span>
            <span className="text-primary opacity-0 animate-fade-in-delay-2">
              {" "}
              Dharani
            </span>
            <span className="text-primary ml-2 opacity-0 animate-fade-in-delay-3">
              {" "}
              Chandran
            </span>
          </h1>

          {/* DESCRIPTION */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto opacity-0 animate-fade-in-delay-4 mt-2 leading-relaxed">

            
            <span className="
              text-2xl md:text-4xl font-bold
              bg-gradient-to-r from-primary to-pink-500 text-transparent bg-clip-text font-bold
            ">
              {displayText}
            </span>

            <br />

            <span className="opacity-80">
              Dedicated to building reliable, scalable, and user-focused applications
              using modern technologies.
            </span>
          </p>

          {/* BUTTON */}
          <div className="opacity-0 animate-fade-in-delay-4 mt-4">
            <a href="#projects" className="cosmic-button">
              View My Work
            </a>
          </div>
        </div>
      </div>

      {/* SCROLL INDICATOR */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
        <span className="text-sm text-muted-foreground mb-2">Scroll</span>
        <ArrowDown className="h-5 w-5 text-primary" />
      </div>
    </section>
  );
};
