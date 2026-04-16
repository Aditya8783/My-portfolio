import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaLinkedin, FaGithub, FaTwitter, FaEnvelope, FaPhone } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setStatus('Sending...');
    setTimeout(() => {
      setStatus('Message Sent Successfully! ✅');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus(''), 3000);
    }, 1500);
  };
  return (
    <section id="contact">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="glass-card"
        style={{ textAlign: 'center', padding: '80px 40px', maxWidth: '1000px', margin: '0 auto', position: 'relative', overflow: 'hidden' }}
      >
        <div style={{ position: 'absolute', top: '-10%', right: '-10%', width: '40%', height: '40%', background: 'radial-gradient(circle, rgba(56, 189, 248, 0.1), transparent)', zIndex: 0 }}></div>
        
        <h2 style={{ fontSize: 'clamp(2.5rem, 8vw, 4rem)', marginBottom: '20px', fontWeight: '900', position: 'relative', zIndex: 1 }}>
          Let's Start a <span className="gradient-text">Conversation</span>
        </h2>
        <p style={{ color: '#94a3b8', fontSize: '1.25rem', marginBottom: '60px', maxWidth: '600px', margin: '0 auto 60px auto', position: 'relative', zIndex: 1 }}>
          Ready to elevate your digital presence? I'm just a message away from bringing your architectural vision to life.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '25px', maxWidth: '600px', margin: '0 auto 60px auto', textAlign: 'left', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '25px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '10px', fontSize: '0.9rem', color: 'var(--primary-color)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' }}>Name</label>
              <input 
                type="text" 
                name="name" 
                value={formData.name}
                onChange={handleChange}
                required
                style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.03)', color: '#fff', outline: 'none', transition: 'var(--transition)' }}
                placeholder="Full Name"
                className="input-focus"
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '10px', fontSize: '0.9rem', color: 'var(--primary-color)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' }}>Email</label>
              <input 
                type="email" 
                name="email" 
                value={formData.email}
                onChange={handleChange}
                required
                style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.03)', color: '#fff', outline: 'none', transition: 'var(--transition)' }}
                placeholder="Email Address"
                className="input-focus"
              />
            </div>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '10px', fontSize: '0.9rem', color: 'var(--primary-color)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' }}>Message</label>
            <textarea 
              name="message" 
              value={formData.message}
              onChange={handleChange}
              required
              rows="6"
              style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.03)', color: '#fff', outline: 'none', resize: 'none', transition: 'var(--transition)' }}
              placeholder="Tell me about your project or vision..."
              className="input-focus"
            ></textarea>
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%', fontSize: '1.1rem', padding: '18px' }}>
            Send Vision Request
          </button>
          {status && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center', marginTop: '15px', color: 'var(--accent-color)', fontWeight: '800' }}>{status}</motion.p>}
        </form>
        
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '30px', position: 'relative', zIndex: 1 }}>
            <p style={{ color: '#f8fafc', fontSize: '1.4rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '15px' }}>
              <FaPhone style={{ color: 'var(--primary-color)' }} /> +91 8825164387
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '40px' }}>
              <a href="https://www.linkedin.com/in/whereisaadi21" target="_blank" rel="noreferrer" className="social-icon-hover"><FaLinkedin size={32} /></a>
              <a href="https://github.com/Aditya8783" target="_blank" rel="noreferrer" className="social-icon-hover"><FaGithub size={32} /></a>
              <a href="mailto:adityamishra1369@gmail.com" className="social-icon-hover"><FaEnvelope size={32} /></a>
            </div>
        </div>
      </motion.div>
      
      <footer style={{ marginTop: '120px', textAlign: 'center', padding: '60px 0', borderTop: '1px solid rgba(255,255,255,0.05)', color: '#94a3b8' }}>
        <h2 className="gradient-text" style={{ fontSize: '1.8rem', fontWeight: '900', marginBottom: '20px' }}>ADITYA MISHRA</h2>
        <p style={{ fontSize: '0.9rem', letterSpacing: '1px', textTransform: 'uppercase' }}>© {new Date().getFullYear()} Architectural Digital Solutions. Engineered with Integrity.</p>
      </footer>
    </section>

  );
};

export default Contact;
