import React from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Nexus',
      desc: 'A full-stack e-commerce platform built with React and Node.js, featuring a custom CMS for product management and seamless checkout.',
      tech: ['React', 'Node.js', 'MySQL'],
      link: 'https://github.com/Aditya8783/Ecommerce-Nexus'
    },
    {
      id: 2,
      title: 'AgencyFlow WordPress Theme',
      desc: 'A premium, high-performance custom WordPress theme designed for digital agencies, with 98+ PageSpeed score.',
      tech: ['WordPress', 'PHP', 'Tailwind'],
      link: 'https://github.com/Aditya8783/AgencyFlow-Theme'
    },
    {
      id: 3,
      title: 'Smart Portfolio Engine',
      desc: 'An interactive portfolio builder for developers that generates dynamic, SEO-optimized personal websites in minutes.',
      tech: ['JavaScript', 'HTML5', 'CSS3'],
      link: 'https://github.com/Aditya8783/Smart-Portfolio'
    }
  ];

  return (
    <section id="projects">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <h2 style={{ fontSize: 'clamp(2.5rem, 8vw, 4rem)', marginBottom: '15px', textAlign: 'center', fontWeight: '800' }}>
          Innovation <span className="gradient-text">Showcase</span>
        </h2>
        <p style={{ textAlign: 'center', color: '#94a3b8', marginBottom: '60px', fontSize: '1.2rem' }}>
          A selection of my most architectural and high-impact digital solutions.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '40px' }}>
          {projects.map(({ id, title, desc, tech, link }) => (
            <motion.div 
              key={id} 
              className="glass-card" 
              whileHover={{ y: -10 }}
              style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}
            >
              <div style={{ 
                height: '240px', 
                background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.1), rgba(129, 140, 248, 0.1))', 
                borderRadius: '16px', 
                marginBottom: '25px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                border: '1px solid rgba(255,255,255,0.05)',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{ 
                    position: 'absolute', 
                    top: 0, 
                    left: 0, 
                    width: '100%', 
                    height: '100%', 
                    background: 'radial-gradient(circle at center, rgba(56, 189, 248, 0.2), transparent)' 
                }}></div>
                <span style={{ fontSize: '1.4rem', fontWeight: '800', color: 'rgba(255,255,255,0.2)', textTransform: 'uppercase', letterSpacing: '4px' }}>Digital Asset</span>
              </div>
              
              <h3 style={{ fontSize: '1.8rem', fontWeight: '900', marginBottom: '15px', color: 'var(--text-color)' }}>{title}</h3>
              <p style={{ color: '#94a3b8', fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '25px', flex: 1 }}>{desc}</p>
              
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '30px' }}>
                {tech.map((t, index) => (
                  <span key={index} style={{ 
                    fontSize: '0.85rem', 
                    padding: '6px 16px', 
                    borderRadius: '50px', 
                    background: 'rgba(56, 189, 248, 0.08)', 
                    color: 'var(--primary-color)',
                    border: '1px solid rgba(56, 189, 248, 0.2)',
                    fontWeight: '700',
                    letterSpacing: '0.5px'
                  }}>{t}</span>
                ))}
              </div>
              
              <div style={{ display: 'flex', gap: '25px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '20px' }}>
                <a href={link} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: '800', color: 'var(--accent-color)', textTransform: 'uppercase', fontSize: '0.9rem', letterSpacing: '1px' }}>
                  Live Demo <FaExternalLinkAlt size={14} />
                </a>
                <a href="https://github.com/Aditya8783" target="_blank" rel="noreferrer" style={{ color: '#94a3b8' }}>
                  <FaGithub size={22} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>


  );
};

export default Projects;
