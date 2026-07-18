import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';

function App() {
  const formRef = useRef();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (formStatus === 'error') {
      setFormStatus('');
    }
    
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus('error');
      setTimeout(() => setFormStatus(''), 3000);
      return;
    }

    setIsLoading(true);

    const serviceId = 'service_jtrzoi4';
    const templateId = 'template_gt47pyj';
    const publicKey = '_QRdAB9Xv_uHwVsUU';

    const templateParams = {
      name: formData.name,
      email: formData.email,
      title: formData.subject || "Portfolio Contact",
      message: formData.message,
    };
    
    emailjs.send(serviceId, templateId, templateParams, publicKey)
      .then(() => {
        setFormStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setFormStatus(''), 4000);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error('Email error:', error);
        setFormStatus('error');
        setTimeout(() => setFormStatus(''), 3000);
        setIsLoading(false);
      });
  };

  return (
    <div className="container">

      {/* ===== NAVIGATION ===== */}
      <nav className="navbar">
        <div className="nav-logo">
          <span className="logo-text">ST</span>
        </div>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#certificates">Certificates</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#achievements">Achievements</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <button className="nav-toggle" aria-label="Toggle menu">
          <i className="fas fa-bars"></i>
        </button>
      </nav>

      {/* ===== HERO ===== */}
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot"></span>
            Open to opportunities
          </div>
          <h1>
            Hi, I'm <span className="gradient-text">Swejal Tembhare</span>
          </h1>
          <div className="hero-title">Full-Stack Developer · Full Stack Web Developer · SDE Intern Aspirant</div>
          <p>
            I'm a Full-Stack Developer and Industrial IoT engineering student who enjoys turning ideas into scalable digital products. I work with the Full stack and have experience building web applications, academic management systems, and IoT/AI projects.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              <i className="fas fa-code" style={{ marginRight: '8px' }}></i>View Projects
            </a>
            <a href="/src/assets/resume.pdf" className="btn btn-outline" download>
              <i className="fas fa-file-pdf" style={{ marginRight: '8px' }}></i>Download Resume
            </a>
          </div>
          <div className="hero-social">
            <a href="https://github.com/Swejaltembhare" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <i className="fab fa-github"></i>
            </a>
            <a href="https://www.linkedin.com/in/swejal-tembhare-6ab612417" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <i className="fab fa-linkedin-in"></i>
            </a>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-image-placeholder">
            <img 
              src="/src/assets/Profile.png" 
              alt="Swejal Tembhare" 
              className="profile-photo"
            />
          </div>
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section id="about" className="about-section">
        <div className="about-container">
          <div className="about-text">
            <h2 className="section-title gradient-text">About Me</h2>
            <p className="about-description">
              I'm a <strong>Final-year B.Tech Industrial IoT student at Priyadarshini College of Engineering, Nagpur, </strong> 
              with a CGPA of <strong>8.49/10</strong> (expected graduation 2027). and a passionate Full-Stack Developer specializing in the MERN stack. I enjoy building scalable web applications and exploring IoT and AI technologies to create impactful real-world solutions.
            </p>
            <div className="about-stats">
              <div className="stat-item">
                <span className="stat-number">9.38</span>
                <span className="stat-label">SGPA (6th Sem)</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">100+</span>
                <span className="stat-label">DSA Problems</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">1</span>
                <span className="stat-label">Live Deployment</span>
              </div>
            </div>
          </div>
          <div className="about-image">
            <div className="about-image-placeholder">
              <i className="fas fa-code"></i>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SKILLS ===== */}
      <section id="skills" className="skills-section">
        <h2 className="section-title gradient-text text-center">Technical Skills</h2>
        <p className="section-sub text-center">Technologies and tools I work with</p>
        <div className="skills-grid">
          <div className="skill-card">
            <div className="skill-icon"><i className="fas fa-code"></i></div>
            <h4>Languages</h4>
            <p>Java, JavaScript, HTML5, CSS3</p>
          </div>
          <div className="skill-card">
            <div className="skill-icon"><i className="fas fa-laptop-code"></i></div>
            <h4>Frontend</h4>
            <p>React.js, Bootstrap 5, Responsive Design, EJS, Tailwind CSS</p>
          </div>
          <div className="skill-card">
            <div className="skill-icon"><i className="fas fa-server"></i></div>
            <h4>Backend</h4>
            <p>Node.js, Express.js, REST APIs, JWT</p>
          </div>
          <div className="skill-card">
            <div className="skill-icon"><i className="fas fa-database"></i></div>
            <h4>Database</h4>
            <p>MongoDB, MySQL</p>
          </div>
          <div className="skill-card">
            <div className="skill-icon"><i className="fas fa-tools"></i></div>
            <h4>Tools & DevOps</h4>
            <p>Git, GitHub, Cloudinary, Vercel, Render</p>
          </div>
          <div className="skill-card">
            <div className="skill-icon"><i className="fas fa-microchip"></i></div>
            <h4>IoT/Hardware & AI</h4>
            <p>ESP32, Arduino, PIC18, YOLOv8, AI/ML</p>
          </div>
        </div>
      </section>

      {/* ===== CERTIFICATES ===== */}
      <section id="certificates" className="certificates-section">
        <h2 className="section-title gradient-text text-center">Certifications</h2>
        <p className="section-sub text-center">Courses and certifications that back up the skills above</p>
        <div className="cert-grid">
          
          <div className="cert-card">
            <div className="cert-icon"><i className="fas fa-laptop-code"></i></div>
            <div className="cert-info">
              <h4>Full Stack Web Development</h4>
              <p className="issuer">Self-paced · MERN</p>
              <a 
                href="https://drive.google.com/file/d/1_9DqMosXKEl7NicH2_XysFeTvgGufv6D/view?usp=drivesdk" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="cert-btn"
              >
                <i className="fas fa-external-link-alt"></i> View Certificate
              </a>
            </div>
          </div>

          <div className="cert-card">
            <div className="cert-icon"><i className="fas fa-code"></i></div>
            <div className="cert-info">
              <h4>DSA with Java</h4>
              <p className="issuer">Data Structures & Algorithms</p>
              <a 
                href="https://drive.google.com/file/d/16C6gpaC5g_HQ2Denqia1uAuR1tW8FNwe/view?usp=drivesdk" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="cert-btn"
              >
                <i className="fas fa-external-link-alt"></i> View Certificate
              </a>
            </div>
          </div>

          <div className="cert-card">
            <div className="cert-icon"><i className="fas fa-paint-brush"></i></div>
            <div className="cert-info">
              <h4>Design Fundamentals with AI</h4>
              <p className="issuer">Adobe · AI-powered design</p>
              <a 
                href="https://drive.google.com/file/d/1aCKMqZvw85q6wTUMdWr6JdDxazfeJb28/view?usp=drivesdk" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="cert-btn"
              >
                <i className="fas fa-external-link-alt"></i> View Certificate
              </a>
            </div>
          </div>

          <div className="cert-card">
            <div className="cert-icon"><i className="fas fa-brain"></i></div>
            <div className="cert-info">
              <h4>Generative AI Mastermind</h4>
              <p className="issuer">AI & GenAI workshop</p>
              <a 
                href="https://drive.google.com/file/d/1wKvYOlCVaJgI5GVp2tGOZFuNIoYxaqfT/view?usp=drivesdk" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="cert-btn"
              >
                <i className="fas fa-external-link-alt"></i> View Certificate
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* ===== PROJECTS ===== */}
      <section id="projects" className="projects-section">
        <h2 className="section-title gradient-text text-center">Featured Project</h2>
        <p className="section-sub text-center">A full-stack platform built for real use cases</p>
        <div className="project-showcase">
          <div className="project-details">
            <div className="project-badge">⭐ Featured</div>
            <h3>EduScheduler</h3>
            <div className="tech-stack">
              <span className="tech-tag">MongoDB</span>
              <span className="tech-tag">Express.js</span>
              <span className="tech-tag">React</span>
              <span className="tech-tag">Node.js</span>
            </div>
            <p>
              Full-stack educational platform for scheduling, resource sharing, 
              and class coordination. Built for real-world use with role-based 
              access, calendar integrations, and responsive UI.
            </p>
            <div className="project-links">
              <a href="https://classroom-roan-eta.vercel.app/" target="_blank" className="btn btn-primary">
                <i className="fas fa-external-link-alt" style={{ marginRight: '6px' }}></i>Live Demo
              </a>
              <a href="https://github.com/Swejaltembhare/EduScheduler" target="_blank" className="btn btn-outline">
                <i className="fab fa-github" style={{ marginRight: '6px' }}></i>GitHub
              </a>
            </div>
          </div>
          <div className="project-preview">
            <div className="preview-content">
              <i className="fas fa-graduation-cap"></i>
              <span>EduScheduler</span>
              <small>Project Preview</small>
            </div>
          </div>
        </div>
      </section>

      {/* ===== EDUCATION ===== */}
      <section id="education" className="education-section">
        <h2 className="section-title gradient-text text-center">Education</h2>
        <div className="education-timeline">
          
          <div className="edu-item">
            <div className="edu-icon"><i className="fas fa-university"></i></div>
            <div className="edu-content">
              <h4>B.Tech Industrial IoT</h4>
              <p className="edu-institution">Priyadarshini College of Engineering, Nagpur</p>
              <p className="edu-meta">CGPA: 8.49/10 · 2023–2027</p>
            </div>
          </div>

          <div className="edu-item">
            <div className="edu-icon"><i className="fas fa-school"></i></div>
            <div className="edu-content">
              <h4>HSC (Class XII)</h4>
              <p className="edu-institution">Maharashtra State Board - Ramkrishna Vidyalaya & Jr. College, Kurhadi</p>
              <p className="edu-meta">
                <span className="edu-badge">Percentage: 56.67%</span>
                <span className="edu-badge">Exam: February 2023</span>
              </p>
            </div>
          </div>

          <div className="edu-item">
            <div className="edu-icon"><i className="fas fa-school"></i></div>
            <div className="edu-content">
              <h4>SSC (Class X)</h4>
              <p className="edu-institution">Maharashtra State Board · Ramkrishna Vidyalaya, Kurhadi</p>
              <p className="edu-meta">
                <span className="edu-badge">Percentage: 92.80%</span>
                <span className="edu-badge">Exam: 2021</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== ACHIEVEMENTS ===== */}
<section id="achievements" className="achievements-section">
  <h2 className="section-title gradient-text text-center">🏆 Achievements</h2>
  <p className="section-sub text-center">Academic excellence & project milestones</p>
  <div className="achievements-grid">
    
    {/* Achievement 1 - SGPA */}
    <div className="achievement-card">
      <div className="achievement-icon trophy">
        <i className="fas fa-trophy"></i>
      </div>
      <div className="achievement-content">
        <h4>🏅 Academic Excellence</h4>
        <p>Achieved <strong>9.38 SGPA</strong> in the 6th Semester of B.Tech Engineering</p>
      </div>
    </div>

    {/* Achievement 2 - Full Stack Projects */}
    <div className="achievement-card">
      <div className="achievement-icon code">
        <i className="fas fa-code"></i>
      </div>
      <div className="achievement-content">
        <h4>💻 Full-Stack Development</h4>
        <p>Built multiple <strong>Full-Stack Web Applications</strong> using the MERN Stack</p>
      </div>
    </div>

    {/* Achievement 3 - Web & IoT Projects */}
    <div className="achievement-card">
      <div className="achievement-icon iot">
        <i className="fas fa-microchip"></i>
      </div>
      <div className="achievement-content">
        <h4>🚀 Project Development</h4>
        <p>Developed projects in <strong>Web Development and Industrial IoT</strong> domains</p>
      </div>
    </div>

    {/* Achievement 4 - Skills */}
    <div className="achievement-card">
      <div className="achievement-icon learning">
        <i className="fas fa-graduation-cap"></i>
      </div>
      <div className="achievement-content">
        <h4>📚 Continuous Learning</h4>
        <p>Improving skills in <strong>Java, DSA, React.js, Node.js, Express.js, and MongoDB</strong></p>
      </div>
    </div>

    {/* Achievement 5 - Career Preparation */}
    <div className="achievement-card">
      <div className="achievement-icon career">
        <i className="fas fa-rocket"></i>
      </div>
      <div className="achievement-content">
        <h4>🌱 Career Readiness</h4>
        <p>Actively preparing for <strong>Software Development and Full-Stack Development</strong> career opportunities</p>
      </div>
    </div>

  </div>
</section>

      {/* ===== CONTACT ===== */}
      <section id="contact" className="contact-section">
        <div className="contact-header">
          <h2 className="section-title gradient-text text-center">Get In Touch</h2>
          <p className="section-sub text-center">Have a question or want to work together? Let's connect!</p>
        </div>
        
        <div className="contact-wrapper">
          <div className="contact-info-card">
            <h3 className="contact-info-title">
              <i className="fas fa-paper-plane" style={{ marginRight: '10px', color: '#818cf8' }}></i>
              Contact Information
            </h3>
            <p className="contact-info-desc">
              I'm always open to new opportunities, collaborations, or just a friendly chat. 
              Feel free to reach out through any of these channels.
            </p>
            
            <div className="contact-details">
              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <i className="fas fa-envelope"></i>
                </div>
                <div className="contact-detail-text">
                  <span className="contact-detail-label">Email</span>
                  <a href="mailto:swejaltembhare044@gmail.com" className="contact-detail-value">
                    swejaltembhare044@gmail.com
                  </a>
                </div>
              </div>
              
              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <i className="fab fa-linkedin-in"></i>
                </div>
                <div className="contact-detail-text">
                  <span className="contact-detail-label">LinkedIn</span>
                  <a href="https://www.linkedin.com/in/swejal-tembhare-6ab612417" target="_blank" rel="noopener noreferrer" className="contact-detail-value">
                    linkedin.com/in/swejal
                  </a>
                </div>
              </div>
              
              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <i className="fab fa-github"></i>
                </div>
                <div className="contact-detail-text">
                  <span className="contact-detail-label">GitHub</span>
                  <a href="https://github.com/Swejaltembhare" target="_blank" rel="noopener noreferrer" className="contact-detail-value">
                    github.com/Swejaltembhare
                  </a>
                </div>
              </div>
              
              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <i className="fas fa-map-marker-alt"></i>
                </div>
                <div className="contact-detail-text">
                  <span className="contact-detail-label">Location</span>
                  <span className="contact-detail-value">Nagpur, India</span>
                </div>
              </div>
            </div>
            
            <div className="contact-status">
              <span className="status-dot"></span>
              <span className="status-text">Available for opportunities</span>
            </div>
          </div>

          <div className="contact-form-card">
            <h3 className="contact-form-title">Send a Message</h3>
            <form className="contact-form" onSubmit={handleSubmit} ref={formRef}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">
                    <i className="fas fa-user" style={{ marginRight: '6px', color: '#818cf8' }}></i>
                    Full Name
                  </label>
                  <input 
                    type="text" 
                    name="name"
                    id="name"
                    placeholder="John Doe" 
                    value={formData.name}
                    onChange={handleChange}
                    required 
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">
                    <i className="fas fa-envelope" style={{ marginRight: '6px', color: '#818cf8' }}></i>
                    Email Address
                  </label>
                  <input 
                    type="email" 
                    name="email"
                    id="email"
                    placeholder="john@example.com" 
                    value={formData.email}
                    onChange={handleChange}
                    required 
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="subject">
                  <i className="fas fa-tag" style={{ marginRight: '6px', color: '#818cf8' }}></i>
                  Subject
                </label>
                <input 
                  type="text" 
                  name="subject"
                  id="subject"
                  placeholder="Project Collaboration" 
                  value={formData.subject}
                  onChange={handleChange}
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">
                  <i className="fas fa-comment" style={{ marginRight: '6px', color: '#818cf8' }}></i>
                  Message
                </label>
                <textarea 
                  name="message"
                  id="message"
                  rows="5" 
                  placeholder="Tell me about your project, idea, or opportunity..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              
              <button type="submit" className="btn btn-primary submit-btn" disabled={isLoading}>
                <i className="fas fa-paper-plane" style={{ marginRight: '10px' }}></i>
                {isLoading ? 'Sending...' : 'Send Message'}
              </button>
              
              {formStatus === 'success' && (
                <div className="form-success">
                  <i className="fas fa-check-circle"></i>
                  Message sent successfully! I'll get back to you soon.
                </div>
              )}
              
              {formStatus === 'error' && (
                <div className="form-error">
                  <i className="fas fa-exclamation-circle"></i>
                  Please fill in all required fields.
                </div>
              )}
              
              <p className="form-footer-text">
                <i className="fas fa-lock" style={{ marginRight: '6px', fontSize: '0.8rem' }}></i>
                Your information will never be shared with third parties.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer>  
        <div className="footer-bottom">
          <p>© 2026 Swejal Tembhare</p>
        </div>
      </footer>

    </div>
  );
}

export default App;