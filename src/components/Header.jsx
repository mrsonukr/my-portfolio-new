import React, { useState, useCallback, memo, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import GooeyNav from "./GooeyNav";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Gallery", href: "/gallery" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const toggleMenu = useCallback(() => {
    setMenuOpen((prev) => !prev);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path) => location.pathname === path;
  const activeIndex = Math.max(
    0,
    navLinks.findIndex((link) => link.href === location.pathname)
  );

  return (
    <header className="fixed top-0 left-0 w-full z-[55]">
      {/* iOS Liquid Glass Background */}
      <div className={`absolute inset-x-0 top-0 h-[calc(100%+64px)] transition-[background-color,backdrop-filter] duration-300 [mask-image:linear-gradient(to_bottom,black_calc(100%-80px),transparent)] [-webkit-mask-image:linear-gradient(to_bottom,black_calc(100%-80px),transparent)] ${
        menuOpen
          ? 'bg-gray-900/85 backdrop-blur-2xl'
          : isScrolled
          ? 'bg-gray-900/70 backdrop-blur-2xl'
          : 'bg-transparent'
      }`}></div>

      {/* Content */}
      <div className="relative flex justify-between items-center p-4 md:px-8 md:py-4">
        <Link to="/" className="text-[32px] font-bold text-white relative z-10">
          mrsonu<span className="logo-dot">.</span>
        </Link>

        {/* Hamburger Icon */}
        <div className="md:hidden relative z-10">
          <label className="hamburger w-6 h-6">
            <input
              type="checkbox"
              checked={menuOpen}
              onChange={() => setMenuOpen(!menuOpen)}
            />
            <svg viewBox="0 0 32 32">
              <path
                className="line line-top-bottom stroke-white"
                d="M27 10 13 10C10.8 10 9 8.2 9 6 9 3.5 10.8 2 13 2 15.2 2 17 3.8 17 6L17 26C17 28.2 18.8 30 21 30 23.2 30 25 28.2 25 26 25 23.8 23.2 22 21 22L7 22"
              />
              <path className="line stroke-white" d="M7 16 27 16" />
            </svg>
          </label>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:block relative z-10">
          <GooeyNav
            items={navLinks.map(({ label }) => ({ label }))}
            activeIndex={activeIndex}
            onChange={(index) => navigate(navLinks[index].href)}
            theme="dark"
            color="#ffffff"
            activeTextColor="#000000"
            colors={["#ffffff", "#00ff00"]}
            size="md"
            frame={true}
            particleCount={15}
            spread={56}
            animationTime={600}
            timeVariance={300}
            gooeyness={0.5}
            wobble={0.5}
            hoverEffect={true}
            style={{ '--gn-frame': 'rgba(31, 41, 55, 0.78)', '--gn-frame-shadow': 'none' }}
          />
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-out ${
          menuOpen ? 'max-h-[360px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        {/* Mobile Menu Content */}
        <nav className="relative px-5 pb-4 pt-2">
          {navLinks.map((link, i) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                to={link.href}
                onClick={toggleMenu}
                style={{ transitionDelay: menuOpen ? `${60 + i * 55}ms` : '0ms' }}
                className={`group flex items-center justify-between py-3.5 border-b border-white/5 last:border-0 transition-all duration-500 ease-out ${
                  menuOpen ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
                }`}
              >
                <span className="flex items-baseline gap-3">
                  <span className={`text-[11px] font-mono ${active ? 'text-primary' : 'text-slate-600'}`}>
                    0{i + 1}
                  </span>
                  <span
                    className={`text-xl font-semibold tracking-wide transition-colors duration-300 ${
                      active ? 'text-primary' : 'text-slate-200 group-hover:text-white'
                    }`}
                  >
                    {link.label}
                  </span>
                </span>
                <span
                  className={`transition-all duration-300 ${
                    active
                      ? 'text-primary'
                      : 'text-slate-600 group-hover:text-primary group-hover:translate-x-1'
                  }`}
                >
                  {active ? '●' : '→'}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

export default memo(Header);
