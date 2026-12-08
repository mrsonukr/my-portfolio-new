import React, { useRef, useEffect, useState, lazy, Suspense } from "react";
import MovingText from "./ui/MovingText";
import Button from "./ui/Button";
import ScrollButton from "./ui/ScrollButton";
import LetterGlitch from "./LetterGlitch";
import { gsap } from "gsap";
import { useAccentColor } from "../theme";

const Lanyard = lazy(() => import("./Lanyard"));

const Hero = () => {
  const accent = useAccentColor();
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const imageRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(
    () => window.matchMedia("(min-width: 768px)").matches
  );

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = e => setIsDesktop(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToAbout = () => scrollToSection("about");
  const scrollToWork = () => scrollToSection("work");

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    gsap.set(contentRef.current, { filter: "blur(12px)" });
    gsap.set(contentRef.current.children, { opacity: 0, y: 50 });
    gsap.set(imageRef.current, { opacity: 0, y: 50 });

    tl.to(contentRef.current, {
      filter: "blur(0px)",
      duration: 0.9,
      clearProps: "all",
    })
      .to(
        contentRef.current.children,
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          clearProps: "all",
        },
        "<"
      )
      .to(
      imageRef.current,
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        clearProps: "all",
      },
      "-=0.4"
    );
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full md:min-h-screen flex items-center justify-center px-4 md:p-12 overflow-hidden bg-gray-900 pt-24 pb-14 md:pt-0 md:pb-0"
    >
      <div className="absolute inset-0 pointer-events-none">
        <LetterGlitch
          glitchColors={[accent, "#61dca3", "#ffffff"]}
          baseColor="#d1fae5"
          baseOpacity={0.12}
          density={0.78}
          glitchAmount={0.45}
          speed={0.85}
          flow={0.65}
          edgeFade={0.16}
          cursorRadius={170}
          interactive={isDesktop}
          clickEffect={isDesktop ? "tear" : "none"}
        />
      </div>
      <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-between relative z-10">
        <div ref={contentRef} className="max-w-3xl z-10 hero-content">
          <h1 className="text-5xl md:text-[72px] font-bold leading-tight mb-4 text-white flex flex-col md:flex-row md:items-center">
            <span className="whitespace-nowrap">Hi, I'm</span>
            <span className="text-primary md:ml-2 flex items-center">
              S{" "}
              <span className="sonu ml-4 mt-2 md:mt-5 w-6  h-6 md:h-8 md:w-8 "></span>
              nu Kumar
            </span>
          </h1>
          <MovingText />
          <p className="text-lg my-6 text-gray-300">
            Passionate about creating innovative web solutions and sharing
            knowledge through technical writing. Specialized in modern web
            technologies and cloud architecture.
          </p>

          <div className="flex gap-4">
            <Button
              variant="primary"
              label="View My Work"
              onClick={scrollToWork}
            />
            <Button
              variant="secondary"
              label="Download CV"
              href="/document/Resume - Sonu Kumar.pdf"
            />
          </div>
        </div>

        <div
          ref={imageRef}
          className="hidden md:block relative mt-10 md:mt-0 w-full max-w-[320px] h-[430px] md:w-[430px] md:max-w-[430px] md:h-screen lg:w-[500px] lg:max-w-[500px]"
        >
          {isDesktop && (
          <Suspense fallback={<div className="w-full h-full" />}>
            <Lanyard
              frontImage="/images/Front.webp"
              imageFit="contain"
              cardColor="#9ca3af"
              orientation="portrait"
              finish="glossy"
              cornerRadius={0.32}
              size={0.45}
              anchor="center"
              strapLength={0.42}
              strapColor="#e40000"
              strapImage="/images/Strap.webp"
              strapWidth={0.72}
              metal="silver"
              gravity={1}
              damping={0.48}
              elasticity={0.55}
              breeze={0.4}
              interactive={true}
              intro={true}
            />
          </Suspense>
          )}
        </div>
      </div>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 hidden md:block md:bottom-12 z-20">
<ScrollButton onClick={scrollToAbout} />
      </div>
    </section>
  );
};

export default Hero;
