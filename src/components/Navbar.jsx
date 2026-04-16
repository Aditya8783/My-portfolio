import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [nav, setNav] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { id: 1, link: 'home' },
    { id: 2, link: 'about' },
    { id: 3, link: 'skills' },
    { id: 4, link: 'projects' },
    { id: 5, link: 'contact' },
  ];

  return (
    <nav className={`fixed w-full flex justify-between items-center z-50 transition-all duration-500 ${scrolled ? 'backdrop-blur-xl bg-slate-950/40 border-b border-white/5 py-4' : 'bg-transparent py-6'}`} 
      style={{
        padding: scrolled ? '0 40px' : '0 60px',
        width: '100%',
        position: 'fixed',
        zIndex: 100,
        transition: '0.4s cubic-bezier(0.4, 0, 0.2, 1)'
      }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <h1 className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: '900', letterSpacing: '-1px' }}>AM</h1>
      </div>

      <ul className="hidden md:flex" style={{ display: scrolled ? 'flex' : 'flex', gap: '40px' }}>
        {links.map(({ id, link }) => (
          <li key={id} style={{ cursor: 'pointer', fontWeight: '700', textTransform: 'uppercase', fontSize: '0.9rem', letterSpacing: '2px' }}>
            <a href={`#${link}`} className="nav-link hover:text-primary transition-all duration-300 relative group">
              {link}
              <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-primary-color transition-all duration-300 group-hover:w-full"></span>
            </a>
          </li>
        ))}
      </ul>

      <div onClick={() => setNav(!nav)} className="md:hidden" style={{ zIndex: 110, cursor: 'pointer', fontSize: '1.8rem', color: 'var(--primary-color)' }}>
        {nav ? <FaTimes /> : <FaBars />}
      </div>

      {nav && (
        <ul style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100vh',
          background: 'rgba(2, 6, 23, 0.98)',
          backdropFilter: 'blur(20px)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 105
        }}>
          {links.map(({ id, link }) => (
            <li key={id} style={{ padding: '25px 0', fontSize: '2.5rem', textTransform: 'uppercase', fontWeight: '800' }}>
              <a onClick={() => setNav(false)} href={`#${link}`} className="gradient-text">{link}</a>
            </li>
          ))}
        </ul>
      )}
    </nav>

  );
};

export default Navbar;
