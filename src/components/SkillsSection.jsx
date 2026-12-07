import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Button from './ui/Button';
import {
  SiReact,
  SiJavascript,
  SiCss3,
  SiMongodb,
  SiNodedotjs,
  SiTailwindcss
} from 'react-icons/si';

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { name: 'React', level: 'Expert', percentage: 90, icon: SiReact },
  { name: 'JavaScript', level: 'Expert', percentage: 85, icon: SiJavascript },
  { name: 'CSS', level: 'Expert', percentage: 88, icon: SiCss3 },
  { name: 'MongoDB', level: 'Advanced', percentage: 82, icon: SiMongodb },
  { name: 'Node.js', level: 'Advanced', percentage: 80, icon: SiNodedotjs },
  { name: 'Tailwind', level: 'Expert', percentage: 92, icon: SiTailwindcss },
];

const SkillsSection = () => {
  const gridRef = useRef(null);
  const progressBarsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gridRef.current.querySelectorAll('.bento-card');
      gsap.fromTo(
        cards,
        { opacity: 0, y: 40, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );

      progressBarsRef.current.forEach((bar, index) => {
        if (bar) {
          gsap.fromTo(
            bar,
            { width: '0%' },
            {
              width: `${skills[index].percentage}%`,
              duration: 1.5,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: bar,
                start: 'top 92%',
                once: true,
              },
            }
          );
        }
      });
    });

    return () => ctx.revert();
  }, []);

  const cardClass =
    'bento-card relative bg-gray-800/60 backdrop-blur-sm border border-white/5 rounded-2xl p-6 overflow-hidden transition-colors duration-300 hover:border-primary/30';

  return (
    <section className="py-24 bg-gray-900 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.1]">
          <svg
            width="100%"
            height="100%"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute top-0 left-0"
          >
            <defs>
              <pattern
                id="dotGrid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <circle
                  cx="20"
                  cy="20"
                  r="2"
                  fill="currentColor"
                  className="text-gray-400"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dotGrid)" />
          </svg>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        {/* Bento Grid */}
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

          {/* Hire Me — large card */}
          <div className={`${cardClass} sm:col-span-2 lg:row-span-3 flex flex-col justify-between`}>
            <div>
              <span className="text-xs font-mono text-primary tracking-widest uppercase">
                01 / Why me
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mt-4 leading-tight">
                Why Hire Me For Your{' '}
                <span className="text-primary">Next Project?</span>
              </h2>
              <p className="text-gray-300 mt-4 leading-relaxed">
                I'm a specialist in UI/UX Design. My passion is designing &
                solving problems through user experience and research.
              </p>
            </div>
            <div className="mt-8">
              <Button variant="primary" label="Hire Me" href="/contact" />
            </div>
          </div>

          {/* Skill tiles — stat style */}
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div key={skill.name} className={`${cardClass} lg:col-span-1 !p-5`}>
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-primary" />
                  <span className="text-xs font-mono text-gray-400 tracking-widest uppercase">
                    {skill.name}
                  </span>
                </div>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-5xl font-bold text-white tracking-tight leading-none">
                    {skill.percentage}
                  </span>
                  <span className="text-lg font-semibold text-gray-400">%</span>
                </div>
                <p className="text-xs text-gray-400 mt-2">{skill.level}</p>
                <div className="h-1 bg-gray-700 rounded-full overflow-hidden mt-4">
                  <div
                    ref={(el) => (progressBarsRef.current[index] = el)}
                    className="h-full bg-primary rounded-full"
                    style={{ width: '0%' }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
