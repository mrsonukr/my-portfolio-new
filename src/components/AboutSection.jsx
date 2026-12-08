import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Button from './ui/Button';
import {
  FaGraduationCap,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhone,
  FaReact,
  FaNodeJs,
  FaJs,
  FaHtml5,
  FaPhp,
  FaDatabase,
  FaFigma,
  FaVideo,
} from 'react-icons/fa';
import { FaGithub, FaLinkedin, FaInstagram, FaFacebookF } from 'react-icons/fa';
import { SiTypescript, SiTailwindcss, SiMongodb, SiAdobephotoshop, SiBuymeacoffee, SiThreads } from 'react-icons/si';

gsap.registerPlugin(ScrollTrigger);

const education = [
  {
    institution: 'Maharishi Markandeshwar Deemed to be University',
    location: 'Mullana, Ambala',
    degree: 'Bachelor of Technology in Computer Science',
    period: '2023 - Present',
  },
  {
    institution: 'D.K. Memorial College',
    location: 'Dumari, Buxar',
    degree: 'Intermediate of Science',
    period: '2019 - 2021',
  },
  {
    institution: 'High School Chilahri',
    location: 'Buxar',
    degree: 'Matriculation',
    period: '2018 - 2019',
  },
];

const skills = [
  { name: 'React.js', level: 'Expert', percentage: 90, icon: <FaReact className="w-5 h-5" /> },
  { name: 'Node.js', level: 'Advanced', percentage: 85, icon: <FaNodeJs className="w-5 h-5" /> },
  { name: 'JavaScript', level: 'Expert', percentage: 95, icon: <FaJs className="w-5 h-5" /> },
  { name: 'TypeScript', level: 'Advanced', percentage: 80, icon: <SiTypescript className="w-5 h-5" /> },
  { name: 'HTML/CSS', level: 'Expert', percentage: 90, icon: <FaHtml5 className="w-5 h-5" /> },
  { name: 'Tailwind CSS', level: 'Expert', percentage: 95, icon: <SiTailwindcss className="w-5 h-5" /> },
  { name: 'PHP', level: 'Intermediate', percentage: 70, icon: <FaPhp className="w-5 h-5" /> },
  { name: 'MongoDB', level: 'Advanced', percentage: 85, icon: <SiMongodb className="w-5 h-5" /> },
  { name: 'MySQL', level: 'Advanced', percentage: 80, icon: <FaDatabase className="w-5 h-5" /> },
  { name: 'Figma', level: 'Expert', percentage: 90, icon: <FaFigma className="w-5 h-5" /> },
  { name: 'Adobe Photoshop', level: 'Advanced', percentage: 85, icon: <SiAdobephotoshop className="w-5 h-5" /> },
  { name: 'Video Editing', level: 'Intermediate', percentage: 75, icon: <FaVideo className="w-5 h-5" /> },
];

const socials = [
  { label: 'GitHub', href: 'https://github.com/mrsonukr', icon: <FaGithub className="w-[18px] h-[18px]" /> },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/mrsonukr', icon: <FaLinkedin className="w-[18px] h-[18px]" /> },
  { label: 'Instagram', href: 'https://instagram.com/mrsonukr', icon: <FaInstagram className="w-[18px] h-[18px]" /> },
  { label: 'Facebook', href: 'https://facebook.com/mrsonukr', icon: <FaFacebookF className="w-[18px] h-[18px]" /> },
  { label: 'Buy me a coffee', href: 'https://buymeacoffee.com/mrsonukr', icon: <SiBuymeacoffee className="w-[18px] h-[18px]" /> },
  { label: 'Threads', href: 'https://threads.net/@mrsonukr', icon: <SiThreads className="w-[18px] h-[18px]" /> },
];

const contact = [
  { icon: <FaEnvelope className="w-5 h-5 text-[var(--on-primary)]" />, label: 'Email', value: 'mssonukr@gmail.com' },
  { icon: <FaMapMarkerAlt className="w-5 h-5 text-[var(--on-primary)]" />, label: 'Location', value: 'Ambala, Haryana - 133207' },
  { icon: <FaPhone className="w-5 h-5 text-[var(--on-primary)] rotate-90" />, label: 'Phone', value: '+91 70615 43815' },
];

const AboutSection = () => {
  const gridRef = useRef(null);
  const headingRef = useRef(null);
  const skillIconsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const letters = headingRef.current.querySelectorAll('.about-letter');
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

      skillIconsRef.current.forEach((icon, index) => {
        if (icon) {
          gsap.fromTo(
            icon,
            { background: `conic-gradient(var(--primary) 0%, #262626 0%)` },
            {
              background: `conic-gradient(var(--primary) ${skills[index].percentage}%, #262626 ${skills[index].percentage}%)`,
              duration: 1.5,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: icon,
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
    <section id="about" className="relative py-24 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4">
        <h2
          ref={headingRef}
          className="text-4xl md:text-5xl font-bold mb-10 text-white text-center"
        >
          {'About Me'.split('').map((char, i) => (
            <span key={i} className="about-letter inline-block">
              {char === ' ' ? ' ' : char}
            </span>
          ))}
        </h2>

        {/* Bento Grid — same as /about page */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

          {/* Bio — large intro card */}
          <div className={`${cardClass} lg:col-span-2 lg:row-span-2 flex flex-col justify-between`}>
            <div>
              <span className="text-xs font-mono text-primary tracking-widest uppercase">
                01 / Who I am
              </span>
              <h3 className="text-2xl md:text-3xl font-bold text-white mt-4 leading-snug">
                Full-stack developer who builds{' '}
                <span className="text-primary">innovative</span> web solutions
              </h3>
              <p className="text-gray-300 mt-4 leading-relaxed">
                With a strong foundation in modern technologies and a keen eye
                for design, I bring ideas to life through clean, efficient, and
                scalable code.
              </p>
            </div>
            <div className="mt-6">
              <p className="text-xs font-mono text-gray-400 tracking-widest uppercase mb-3">
                Social Profiles
              </p>
              <div className="flex items-center gap-2.5">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-10 h-10 rounded-xl bg-gray-700/50 border border-white/5 flex items-center justify-center text-gray-300 hover:text-primary hover:border-primary/40 transition-colors"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Photo */}
          <div className={`${cardClass} lg:col-span-1 lg:row-span-2 !p-0`}>
            <img
              src="/images/me-fade.webp"
              alt="Sonu Kumar"
              className="w-full h-full min-h-[280px] object-cover object-top"
            />
          </div>

          {/* Contact */}
          <div className={`${cardClass} lg:col-span-1 lg:row-span-2`}>
            <span className="text-xs font-mono text-primary tracking-widest uppercase">
              02 / Contact
            </span>
            <div className="mt-5 space-y-5">
              {contact.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-10 h-10 shrink-0 bg-primary rounded-xl flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-gray-400">{item.label}</p>
                    <p className="text-sm text-white font-medium truncate">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className={`${cardClass} lg:col-span-2 lg:row-span-2`}>
            <span className="text-xs font-mono text-primary tracking-widest uppercase">
              03 / Education
            </span>
            <div className="mt-5 space-y-5">
              {education.map((edu, index) => (
                <div key={index} className="flex gap-4 items-start">
                  <div className="mt-1 w-9 h-9 shrink-0 bg-gray-700/60 rounded-lg flex items-center justify-center">
                    <FaGraduationCap className="w-4 h-4 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold text-white leading-tight">
                      {edu.institution}
                    </h3>
                    <p className="text-sm text-gray-300 mt-0.5">{edu.degree}</p>
                    <p className="text-xs text-gray-400">
                      {edu.location} · <span className="text-primary">{edu.period}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className={`${cardClass} lg:col-span-2 lg:row-span-2`}>
            <span className="text-xs font-mono text-primary tracking-widest uppercase">
              04 / Skills
            </span>
            <div className="mt-5 grid grid-cols-3 sm:grid-cols-4 gap-4">
              {skills.map((skill, index) => (
                <div key={index} className="flex flex-col items-center gap-2">
                  <div
                    ref={(el) => (skillIconsRef.current[index] = el)}
                    className="relative w-12 h-12 flex items-center justify-center"
                    style={{
                      background: `conic-gradient(var(--primary) 0%, #262626 0%)`,
                      borderRadius: '50%',
                    }}
                  >
                    <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-primary">
                      {skill.icon}
                    </div>
                  </div>
                  <div className="text-center">
                    <h3 className="text-[11px] font-semibold text-white leading-tight">
                      {skill.name}
                    </h3>
                    <span className="text-[10px] text-primary">{skill.level}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
