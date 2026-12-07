import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Button from './ui/Button';

gsap.registerPlugin(ScrollTrigger);

const ContactSection = () => {
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const headingRef = useRef(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  useEffect(() => {
    const section = sectionRef.current;
    const form = formRef.current;

    const letters = headingRef.current.querySelectorAll('.contact-letter');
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

    gsap.set(form.children, {
      opacity: 0,
      y: 50 
    });

    gsap.to(form.children, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.2,
      scrollTrigger: {
        trigger: section,
        start: "top 85%",
        once: true // This ensures animation plays only once
      }
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const formData = new FormData(e.target);

    try {
      const response = await fetch('https://formspree.io/f/mblygoav', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setSubmitStatus('success');
        e.target.reset();
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 bg-gray-900"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h2
            ref={headingRef}
            className="text-4xl font-bold text-center mb-12 text-white"
          >
            {"Let's Connect".split('').map((char, i) => (
              <span key={i} className="contact-letter inline-block">
                {char === ' ' ? ' ' : char}
              </span>
            ))}
          </h2>
          
          {submitStatus === 'success' && (
            <div className="mb-6 p-4 bg-green-900/30 border border-green-600 text-green-300 rounded-lg">
              Thank you! Your message has been sent successfully. I'll get back to you soon.
            </div>
          )}

          {submitStatus === 'error' && (
            <div className="mb-6 p-4 bg-red-900/30 border border-red-600 text-red-300 rounded-lg">
              Sorry, there was an error sending your message. Please try again or contact me directly.
            </div>
          )}

          <form
            ref={formRef}
            className="bg-gray-800/60 backdrop-blur-sm border border-white/5 rounded-2xl p-6 sm:p-8 space-y-5"
            onSubmit={handleSubmit}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="block text-[11px] font-mono uppercase tracking-widest text-gray-500 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-white/10 bg-gray-900/60 text-white placeholder-gray-600 focus:outline-none focus:border-primary/60 transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-[11px] font-mono uppercase tracking-widest text-gray-500 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-white/10 bg-gray-900/60 text-white placeholder-gray-600 focus:outline-none focus:border-primary/60 transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>
            <div>
              <label htmlFor="message" className="block text-[11px] font-mono uppercase tracking-widest text-gray-500 mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="5"
                required
                className="w-full px-4 py-3 rounded-xl border border-white/10 bg-gray-900/60 text-white placeholder-gray-600 focus:outline-none focus:border-primary/60 transition-colors resize-none"
                placeholder="Your message..."
              ></textarea>
            </div>
            <div className="text-center pt-1">
              {isSubmitting ? (
                <button
                  type="submit"
                  disabled
                  className="bg-gray-400 text-gray-700 cursor-not-allowed px-6 py-3 rounded-full font-semibold text-base"
                >
                  Sending...
                </button>
              ) : (
                <Button
                  variant="primary"
                  label="Send Message"
                  type="button"
                  onClick={(e) => {
                    e.target.closest('form')?.requestSubmit();
                  }}
                />
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;