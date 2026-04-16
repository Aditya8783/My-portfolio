import { motion } from 'framer-motion';
import profileImg from '../assets/profile.jpg';

const About = () => {
  return (
    <section id="about">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 style={{ fontSize: 'clamp(2.5rem, 8vw, 4rem)', marginBottom: '60px', textAlign: 'center', fontWeight: '800' }}>
          About <span className="gradient-text">Me</span>
        </h2>
        
        <div className="glass-card" style={{ maxWidth: '1000px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '60px', alignItems: 'center' }}>
          <div style={{ position: 'relative', height: '500px', borderRadius: '24px', overflow: 'hidden', border: '1px solid var(--glass-border)', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}>
             <img src={profileImg} alt="ADITYA MISHRA" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
             <div style={{ position: 'absolute', bottom: '0', left: '0', width: '100%', padding: '30px', background: 'linear-gradient(to top, var(--bg-color), transparent)' }}>
                <p style={{ fontSize: '1.8rem', fontWeight: '900', letterSpacing: '1px' }}>ADITYA MISHRA</p>
                <p style={{ fontSize: '1.1rem', color: 'var(--accent-color)', fontWeight: '600' }}>Full Stack Architect</p>
             </div>
          </div>

          <div>
            <p style={{ fontSize: '1.15rem', lineHeight: '1.9', color: '#cbd5e1' }}>
              Hi, I’m <strong style={{ color: 'var(--primary-color)' }}>ADITYA MISHRA</strong>, a visionary Web Developer dedicated to crafting high-performance, visually stunning digital experiences. 
            </p>
            <br />
            <p style={{ fontSize: '1.15rem', lineHeight: '1.9', color: '#cbd5e1' }}>
              Specializing in <strong style={{ color: 'var(--secondary-color)' }}>React, Node.js, and WordPress</strong>, I transform complex ideas into elegant, user-centric solutions. Every pixel I place is driven by a passion for innovation.
            </p>
            <br />
            <p style={{ fontSize: '1.15rem', lineHeight: '1.9', color: '#cbd5e1' }}>
              My mission is to push the boundaries of modern web development, ensuring every project is not just a website, but a masterpiece of code and design.
            </p>
            
            <div style={{ marginTop: '40px', display: 'flex', gap: '15px' }}>
                <div style={{ textAlign: 'center', flex: 1, padding: '15px', borderRadius: '12px', background: 'rgba(255,255,255,0.03)' }}>
                    <p style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--primary-color)' }}>3+</p>
                    <p style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: '#94a3b8' }}>Years Exp.</p>
                </div>
                <div style={{ textAlign: 'center', flex: 1, padding: '15px', borderRadius: '12px', background: 'rgba(255,255,255,0.03)' }}>
                    <p style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--secondary-color)' }}>50+</p>
                    <p style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: '#94a3b8' }}>Projects</p>
                </div>
                <div style={{ textAlign: 'center', flex: 1, padding: '15px', borderRadius: '12px', background: 'rgba(255,255,255,0.03)' }}>
                    <p style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--accent-color)' }}>100%</p>
                    <p style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: '#94a3b8' }}>Success</p>
                </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>

  );
};

export default About;
