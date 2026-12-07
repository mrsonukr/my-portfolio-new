import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const works = [
  {
    name: 'Physiovidya',
    url: 'https://physiovidya.in',
    domain: 'physiovidya.in',
    description: 'Physiotherapy learning platform with structured courses & case studies',
    image: '/images/work-physiovidya.png',
    favicon: '/images/fav-physiovidya.png',
  },
  {
    name: 'GetNotes',
    url: 'https://getnotes.in',
    domain: 'getnotes.in',
    description: 'Premium study materials store with instant downloads',
    image: '/images/work-getnotes.png',
    favicon: '/images/fav-getnotes.png',
  },
  {
    name: 'WishingTo',
    url: 'https://wishingto.org',
    domain: 'wishingto.org',
    description: 'Personalized celebration websites & digital keepsakes',
    image: '/images/work-wishingto.png',
    favicon: '/images/fav-wishingto.png',
  },
];

const ProjectsSection = () => {
  const gridRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const letters = headingRef.current.querySelectorAll('.work-letter');
      gsap.fromTo(
        letters,
        { opacity: 0, y: 24, filter: 'blur(8px)' },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.7,
          stagger: 0.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 88%',
            once: true,
          },
        }
      );

      const cards = gridRef.current.querySelectorAll('.work-card');
      gsap.fromTo(
        cards,
        { opacity: 0, y: 40, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-24 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          ref={headingRef}
          className="text-4xl font-bold text-center mb-12 text-white"
        >
          {'My Work'.split('').map((char, i) => (
            <span key={i} className="work-letter inline-block">
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </h2>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {works.map((work) => (
            <a
              key={work.name}
              href={work.url}
              target="_blank"
              rel="noopener noreferrer"
              className="work-card group relative bg-gray-800/60 backdrop-blur-sm border border-white/5 rounded-2xl overflow-hidden transition-all duration-300 hover:border-primary/30 hover:-translate-y-1"
            >
              {/* Browser chrome bar */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
                <span className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]"></span>
                </span>
                <span className="ml-2 flex-1 inline-flex items-center justify-center gap-1.5 text-center text-xs font-mono text-gray-400 bg-gray-900/60 rounded-md px-3 py-1 truncate">
                  <img src={work.favicon} alt="" className="w-3.5 h-3.5 rounded-sm" />
                  {work.domain}
                </span>
                <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-primary transition-colors" />
              </div>

              {/* Screenshot */}
              <div className="relative aspect-[8/5] overflow-hidden">
                <img
                  src={work.image}
                  alt={`${work.name} website`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              {/* Info */}
              <div className="p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-base font-semibold text-white">
                    {work.name}
                  </h3>
                  <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">
                    {work.description}
                  </p>
                </div>
                <span className="shrink-0 text-xs font-medium text-primary border border-primary/30 rounded-full px-3 py-1 group-hover:bg-primary group-hover:text-black transition-colors">
                  Visit
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
