import React from 'react';
import { motion } from 'framer-motion';
import { FaHtml5, FaCss3Alt, FaJs, FaWordpress, FaPhp, FaDatabase } from 'react-icons/fa';

const Skills = () => {
  const skills = [
    { id: 1, icon: <FaHtml5 style={{ color: '#e34f26' }} />, title: 'HTML5', level: 'Expert', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML' },
    { id: 2, icon: <FaCss3Alt style={{ color: '#1572b6' }} />, title: 'CSS3', level: 'Expert', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS' },
    { id: 3, icon: <FaJs style={{ color: '#f7df1e' }} />, title: 'JavaScript', level: 'Advanced', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
    { id: 4, icon: <FaWordpress style={{ color: '#21759b' }} />, title: 'WordPress', level: 'Expert', url: 'https://wordpress.org/' },
    { id: 5, icon: <FaPhp style={{ color: '#777bb4' }} />, title: 'PHP', level: 'Basic', url: 'https://www.php.net/' },
    { id: 6, icon: <FaDatabase style={{ color: '#00758f' }} />, title: 'MySQL', level: 'Basic', url: 'https://www.mysql.com/' },
  ];

  return (
    <section id="skills">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 style={{ fontSize: 'clamp(2.5rem, 8vw, 4rem)', marginBottom: '15px', textAlign: 'center', fontWeight: '800' }}>
          Technical <span className="gradient-text">Arsenal</span>
        </h2>
        <p style={{ textAlign: 'center', color: '#94a3b8', marginBottom: '60px', fontSize: '1.2rem' }}>
          The cutting-edge tools I use to bring digital visions to life.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '30px' }}>
          {skills.map(({ id, icon, title, level, url }) => (
            <motion.a 
              key={id} 
              href={url} 
              target="_blank" 
              rel="noreferrer"
              className="glass-card" 
              whileHover={{ scale: 1.05, borderColor: 'var(--primary-color)' }}
              style={{ 
                textAlign: 'center', 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                gap: '20px',
                cursor: 'pointer',
                color: 'inherit',
                padding: '40px 20px'
              }}
            >
              <div style={{ fontSize: '4rem', filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.1))' }}>{icon}</div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: '800', letterSpacing: '1px' }}>{title}</h3>
              <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', position: 'relative' }}>
                <div style={{ 
                    position: 'absolute', 
                    top: 0, 
                    left: 0, 
                    height: '100%', 
                    width: level === 'Expert' ? '100%' : level === 'Advanced' ? '80%' : '50%', 
                    background: 'var(--primary-color)',
                    borderRadius: '2px',
                    boxShadow: '0 0 10px var(--primary-color)'
                }}></div>
              </div>
              <p style={{ fontSize: '0.9rem', color: '#94a3b8', fontWeight: '600', textTransform: 'uppercase' }}>{level}</p>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </section>

  );
};

export default Skills;
