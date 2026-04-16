import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="home" style={{ 
      height: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center', 
      alignItems: 'center',
      textAlign: 'center',
      paddingTop: '80px'
    }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{ fontSize: '1.2rem', color: 'var(--accent-color)', fontWeight: '600', letterSpacing: '4px', textTransform: 'uppercase', marginBottom: '15px' }}
        >
          Creative Developer
        </motion.p>
        <h1 style={{ fontSize: 'clamp(3.5rem, 12vw, 7rem)', fontWeight: '900', lineHeight: '0.9', letterSpacing: '-2px', marginBottom: '20px' }}>
          <span className="gradient-text">ADITYA MISHRA</span>
        </h1>
        <motion.h2 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          style={{ fontSize: 'clamp(1.2rem, 4vw, 2rem)', color: '#94a3b8', fontWeight: '400', maxWidth: '800px', margin: '0 auto' }}
        >
          Building Digital Architectures & Seamless User Experiences
        </motion.h2>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginTop: '45px' }}
        >
          <a href="#projects" className="btn-primary">Explore Portfolio</a>
          <a href="#contact" style={{ 
            padding: '14px 32px', 
            borderRadius: '12px', 
            border: '2px solid var(--primary-color)',
            fontWeight: '700',
            color: 'var(--primary-color)',
            textTransform: 'uppercase',
            letterSpacing: '1px'
          }} className="btn-secondary-hover">Get In Touch</a>
        </motion.div>
      </motion.div>
    </section>

  );
};

export default Hero;
