import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const textRef = useRef(null);
  const cardsRef = useRef(null);

  // Calculate experience from 2023-01-01
  const calculateExperience = () => {
    const startDate = new Date('2023-01-01');
    const currentDate = new Date();
    const diffTime = Math.abs(currentDate - startDate);
    const diffDays = diffTime / (1000 * 60 * 60 * 24);
    const diffYears = diffDays / 365.25;
    return Math.floor(diffYears);
  };

  const experience = calculateExperience();

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const text = textRef.current;
    const cards = cardsRef.current;

    gsap.set([heading, text, cards.children], { 
      opacity: 0,
      y: 50 
    });

    gsap.to(heading, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      scrollTrigger: {
        trigger: section,
        start: "top 85%",
        once: true // This ensures animation plays only once
      }
    });

    gsap.to(text, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      delay: 0.2,
      scrollTrigger: {
        trigger: section,
        start: "top 85%",
        once: true // This ensures animation plays only once
      }
    });

    gsap.to(cards.children, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.2,
      scrollTrigger: {
        trigger: cards,
        start: "top 90%",
        once: true // This ensures animation plays only once
      }
    });
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 bg-gray-900 flex items-center justify-center min-h-screen"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 ref={headingRef} className="text-4xl font-bold text-center mb-8 text-white">
          About Me
        </h2>
        <div ref={textRef} className="text-center text-gray-300 mx-auto mb-12 text-lg leading-relaxed max-w-3xl space-y-4">
          <p>
            I'm a passionate Computer Science Engineering student with over {experience} years of hands-on experience in full-stack development and UI/UX design. I enjoy building modern, user-friendly applications that combine clean design with efficient functionality. From designing intuitive interfaces to developing scalable web applications, I love turning ideas into practical solutions that solve real-world problems.
          </p>
          <p>
            Driven by curiosity and a continuous learning mindset, I'm always exploring new technologies, frameworks, and development practices to improve my skills. My goal is to create impactful digital products while growing as a developer and designer, embracing every project as an opportunity to innovate, learn, and push the boundaries of technology.
          </p>
        </div>

        <div ref={cardsRef} className="flex flex-row flex-wrap justify-center gap-4 max-w-5xl mx-auto px-2">
          <div className="card w-[30%] min-w-[100px] max-w-[150px]">
            <div className="bg bg-gray-800 outline-gray-800"></div>
            <div className="blob"></div>
            <div className="relative z-10 p-4 text-center">
              <h3 className="text-2xl sm:text-4xl font-bold text-primary mb-2">{experience}+ Years</h3>
              <p className="text-sm text-gray-300">Experience</p>
            </div>
          </div>
          <div className="card w-[30%] min-w-[100px] max-w-[150px]">
            <div className="bg bg-gray-800 outline-gray-800"></div>
            <div className="blob"></div>
            <div className="relative z-10 p-4 text-center">
              <h3 className="text-2xl sm:text-4xl font-bold text-primary mb-2">15+</h3>
              <p className="text-sm text-gray-300">Projects Completed</p>
            </div>
          </div>
          <div className="card w-[30%] min-w-[100px] max-w-[150px]">
            <div className="bg bg-gray-800 outline-gray-800"></div>
            <div className="blob"></div>
            <div className="relative z-10 p-4 text-center">
              <h3 className="text-2xl sm:text-4xl font-bold text-primary mb-2">10+</h3>
              <p className="text-sm text-gray-300">Tech Stacks Mastered</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;