import React, { useState, useRef, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import profile from "./assets/Profile.png";
import resume from "./assets/artithakur_resume.pdf";
import dashboard from "./assets/dashboard.png";
import { FaHeart, FaBars, FaTimes, FaSun, FaMoon } from "react-icons/fa";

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
  const [showImage, setShowImage] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme;
    }
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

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
    const serviceId = 'service_z30chcc';
    const templateId = 'template_ur1faq6';
    const publicKey = 'BBh7Ps7UYuaUT7g8l';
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

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'certificates', 'projects', 'education', 'contact'];
      const scrollPosition = window.scrollY + 100;
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  return (
    <div className="bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-sans antialiased overflow-x-hidden transition-colors duration-300">

      {/*NAVBAR*/}
      <nav className="fixed top-0 left-0 w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-gray-200 dark:border-slate-700 z-50 transition-colors duration-300">
        <div className="max-w-[1200px] w-[92%] mx-auto flex justify-between items-center h-16 sm:h-20">
          <a
            href="#home"
            className="px-2 sm:px-3 py-2 rounded-lg font-bold text-xl sm:text-2xl
             bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent
             hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-all duration-300
             relative after:content-[''] after:absolute
             after:bottom-0 after:left-0 after:w-0 after:h-0.5
             after:bg-gradient-to-r after:from-purple-400 after:to-blue-400
             after:transition-all after:duration-300 hover:after:w-full"
          >
            AT
          </a>

          <ul className="hidden md:flex items-center gap-4 lg:gap-8 list-none m-0 p-0">
            <li><a href="#about" className={`text-gray-600 dark:text-gray-300 px-2 lg:px-3 py-2 rounded-lg font-medium text-xs lg:text-sm hover:bg-blue-50 dark:hover:bg-blue-950/30 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-purple-400 after:to-blue-400 after:transition-all after:duration-300 hover:after:w-full ${activeSection === 'about' ? 'text-blue-600 dark:text-blue-400 after:w-full' : ''}`}>About</a></li>
            <li><a href="#skills" className={`text-gray-600 dark:text-gray-300 px-2 lg:px-3 py-2 rounded-lg font-medium text-xs lg:text-sm hover:bg-blue-50 dark:hover:bg-blue-950/30 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-purple-400 after:to-blue-400 after:transition-all after:duration-300 hover:after:w-full ${activeSection === 'skills' ? 'text-blue-600 dark:text-blue-400 after:w-full' : ''}`}>Skills</a></li>
            <li><a href="#certificates" className={`text-gray-600 dark:text-gray-300 px-2 lg:px-3 py-2 rounded-lg font-medium text-xs lg:text-sm hover:bg-blue-50 dark:hover:bg-blue-950/30 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-purple-400 after:to-blue-400 after:transition-all after:duration-300 hover:after:w-full ${activeSection === 'certificates' ? 'text-blue-600 dark:text-blue-400 after:w-full' : ''}`}>Certificates</a></li>
            <li><a href="#projects" className={`text-gray-600 dark:text-gray-300 px-2 lg:px-3 py-2 rounded-lg font-medium text-xs lg:text-sm hover:bg-blue-50 dark:hover:bg-blue-950/30 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-purple-400 after:to-blue-400 after:transition-all after:duration-300 hover:after:w-full ${activeSection === 'projects' ? 'text-blue-600 dark:text-blue-400 after:w-full' : ''}`}>Projects</a></li>
            <li><a href="#education" className={`text-gray-600 dark:text-gray-300 px-2 lg:px-3 py-2 rounded-lg font-medium text-xs lg:text-sm hover:bg-blue-50 dark:hover:bg-blue-950/30 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-purple-400 after:to-blue-400 after:transition-all after:duration-300 hover:after:w-full ${activeSection === 'education' ? 'text-blue-600 dark:text-blue-400 after:w-full' : ''}`}>Education</a></li>
            <li><a href="#contact" className={`text-gray-600 dark:text-gray-300 px-2 lg:px-3 py-2 rounded-lg font-medium text-xs lg:text-sm hover:bg-blue-50 dark:hover:bg-blue-950/30 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-purple-400 after:to-blue-400 after:transition-all after:duration-300 hover:after:w-full ${activeSection === 'contact' ? 'text-blue-600 dark:text-blue-400 after:w-full' : ''}`}>Contact</a></li>
          </ul>

          <div className="flex items-center gap-2 sm:gap-4">
            <a
              href={resume}
              download="Arti_Thakur_Resume.pdf"
              className="hidden xs:inline-flex items-center px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl font-semibold transition-all duration-300 border border-gray-300 dark:border-slate-600 text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700 text-xs sm:text-sm"
            >
              <i className="fas fa-file-pdf mr-1 sm:mr-2"></i>
              Resume
            </a>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors duration-300 border border-gray-200 dark:border-slate-700"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <FaMoon className="text-gray-700 dark:text-gray-300 text-lg" />
              ) : (
                <FaSun className="text-yellow-500 text-lg" />
              )}
            </button>

            <button
              className="md:hidden bg-none border-none text-2xl cursor-pointer p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              aria-label="Toggle menu"
              onClick={toggleMenu}
            >
              {isMenuOpen ? <FaTimes className="text-gray-700 dark:text-gray-300" /> : <FaBars className="text-gray-700 dark:text-gray-300" />}
            </button>
          </div>
        </div>

        <div className={`md:hidden fixed top-16 sm:top-20 left-0 w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-gray-200 dark:border-slate-700 shadow-lg transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-[calc(100vh-64px)] opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
          <ul className="flex flex-col items-center py-4 px-4 list-none m-0">
            <li className="w-full"><a href="#about" onClick={closeMenu} className={`block w-full text-center text-gray-600 dark:text-gray-300 px-4 py-3 rounded-lg font-medium text-sm hover:bg-blue-50 dark:hover:bg-blue-950/30 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 ${activeSection === 'about' ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/30' : ''}`}>About</a></li>
            <li className="w-full"><a href="#skills" onClick={closeMenu} className={`block w-full text-center text-gray-600 dark:text-gray-300 px-4 py-3 rounded-lg font-medium text-sm hover:bg-blue-50 dark:hover:bg-blue-950/30 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 ${activeSection === 'skills' ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/30' : ''}`}>Skills</a></li>
            <li className="w-full"><a href="#certificates" onClick={closeMenu} className={`block w-full text-center text-gray-600 dark:text-gray-300 px-4 py-3 rounded-lg font-medium text-sm hover:bg-blue-50 dark:hover:bg-blue-950/30 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 ${activeSection === 'certificates' ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/30' : ''}`}>Certificates</a></li>
            <li className="w-full"><a href="#projects" onClick={closeMenu} className={`block w-full text-center text-gray-600 dark:text-gray-300 px-4 py-3 rounded-lg font-medium text-sm hover:bg-blue-50 dark:hover:bg-blue-950/30 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 ${activeSection === 'projects' ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/30' : ''}`}>Projects</a></li>
            <li className="w-full"><a href="#education" onClick={closeMenu} className={`block w-full text-center text-gray-600 dark:text-gray-300 px-4 py-3 rounded-lg font-medium text-sm hover:bg-blue-50 dark:hover:bg-blue-950/30 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 ${activeSection === 'education' ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/30' : ''}`}>Education</a></li>
            <li className="w-full"><a href="#contact" onClick={closeMenu} className={`block w-full text-center text-gray-600 dark:text-gray-300 px-4 py-3 rounded-lg font-medium text-sm hover:bg-blue-50 dark:hover:bg-blue-950/30 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 ${activeSection === 'contact' ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/30' : ''}`}>Contact</a></li>
            <li className="w-full mt-2">
              <a
                href={resume}
                download="Arti_Thakur_Resume.pdf"
                onClick={closeMenu}
                className="block w-full text-center px-4 py-3 rounded-xl font-semibold transition-all duration-300 border border-gray-300 dark:border-slate-600 text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700 text-sm"
              >
                <i className="fas fa-file-pdf mr-2"></i>
                Download Resume
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/*  HERO  */}
      <section className="max-w-[1200px] w-[92%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 md:pb-20 min-h-[80vh]" id="home">
        <div className="hero-content order-2 lg:order-1">
          <div className="inline-flex items-center gap-2 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-700 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium mb-4 sm:mb-6 w-fit transition-colors duration-300">
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            Open to Internship Opportunities
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold leading-tight text-slate-900 dark:text-white">
            Hi, I'm
            <br />
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Arti Thakur
            </span>
          </h1>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg lg:text-xl text-slate-600 dark:text-slate-300 font-medium transition-colors duration-300">
            Full-Stack Developer  /  Software Engineer Intern
          </p>
          <p className="mt-4 sm:mt-5 max-w-xl text-slate-600 dark:text-slate-300 leading-6 sm:leading-7 md:leading-8 text-sm sm:text-base md:text-lg transition-colors duration-300">
            Passionate <strong className="text-slate-900 dark:text-white">Full-Stack Developer</strong> and
            <strong className="text-slate-900 dark:text-white"> B.Tech Information Technology</strong> student with a strong
            interest in software development and problem-solving. I enjoy
            transforming ideas into responsive, scalable, and user-friendly web
            applications while continuously learning and exploring modern
            technologies.
          </p>
          <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="#projects"
              className="inline-flex items-center px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition shadow-lg text-xs sm:text-sm md:text-base"
            >
              <i className="fas fa-code mr-1.5 sm:mr-2"></i>
              View Projects
            </a>
            <a
              href={resume}
              download="Arti_Thakur_Resume.pdf"
              className="inline-flex items-center px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold hover:bg-gray-100 dark:hover:bg-slate-700 transition text-xs sm:text-sm md:text-base"
            >
              <i className="fas fa-download mr-1.5 sm:mr-2"></i>
              Download Resume
            </a>
            <a
              href="https://github.com/Aaru3453"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 flex items-center justify-center hover:bg-[#0A66C2] hover:text-white transition"
            >
              <i className="fab fa-github text-lg sm:text-xl text-gray-800 dark:text-gray-300"></i>
            </a>
            <a
              href="https://www.linkedin.com/in/arti-thakur-4a41aa342/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 flex items-center justify-center hover:bg-[#0A66C2] hover:text-white transition"
            >
              <i className="fab fa-linkedin-in text-lg sm:text-xl text-gray-700 dark:text-gray-300"></i>
            </a>
          </div>
        </div>

        <div className="flex justify-center items-center order-1 lg:order-2">
          <div className="relative">
            <div className="absolute -inset-6 sm:-inset-10 bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 rounded-full blur-2xl sm:blur-3xl opacity-25 animate-pulse"></div>
            <div className="absolute -top-4 sm:-top-6 -left-4 sm:-left-6 w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-blue-200 dark:bg-blue-800/50 rounded-full opacity-60 animate-bounce"></div>
            <div
              className="absolute -bottom-3 sm:-bottom-5 -right-3 sm:-right-5 w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-purple-200 dark:bg-purple-800/50 rounded-full opacity-60"
              style={{
                animation: "float 4s ease-in-out infinite",
              }}
            ></div>
            <div
              className="absolute inset-0 rounded-full p-0.5 sm:p-1"
              style={{
                background:
                  "linear-gradient(135deg,#2563eb,#7c3aed,#06b6d4,#2563eb)",
                animation: "spin 10s linear infinite",
              }}
            >
            </div>
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-[360px] lg:h-[360px] xl:w-[420px] xl:h-[420px] rounded-full bg-white dark:bg-slate-800 p-1.5 sm:p-2 shadow-[0_20px_60px_rgba(37,99,235,0.25)] dark:shadow-[0_20px_60px_rgba(37,99,235,0.15)] transition-colors duration-300">
              <div className="w-full h-full rounded-full overflow-hidden border-2 sm:border-4 border-white dark:border-slate-700">
                <img
                  src={profile}
                  alt="Arti Thakur"
                  className="w-full h-full object-cover transition duration-700 hover:scale-110"
                />
              </div>
            </div>
            <div
              className="absolute top-2 sm:top-4 -right-4 sm:-right-6 md:-right-8 bg-white dark:bg-slate-800 shadow-xl rounded-xl px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 flex items-center gap-1.5 sm:gap-2 animate-bounce transition-colors duration-300"
            >
              <i className="fab fa-react text-sky-500 text-xs sm:text-sm md:text-base lg:text-lg"></i>
              <span className="font-medium text-gray-700 dark:text-gray-300 text-[10px] sm:text-xs md:text-sm">React</span>
            </div>
            <div
              className="absolute top-16 sm:top-20 md:top-28 -left-10 sm:-left-12 md:-left-16 bg-white dark:bg-slate-800 shadow-xl rounded-xl px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 flex items-center gap-1.5 sm:gap-2 animate-float transition-colors duration-300"
            >
              <i className="fab fa-node-js text-green-600 text-xs sm:text-sm md:text-base lg:text-lg"></i>
              <span className="font-medium text-gray-700 dark:text-gray-300 text-[10px] sm:text-xs md:text-sm">Node.js</span>
            </div>
            <div
              className="absolute bottom-6 sm:bottom-8 md:bottom-12 -right-6 sm:-right-8 md:-right-12 bg-white dark:bg-slate-800 shadow-xl rounded-xl px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 flex items-center gap-1.5 sm:gap-2 animate-float transition-colors duration-300"
            >
              <i className="fas fa-database text-green-500 text-xs sm:text-sm md:text-base lg:text-lg"></i>
              <span className="font-medium text-gray-700 dark:text-gray-300 text-[10px] sm:text-xs md:text-sm">MongoDB</span>
            </div>
            <div
              className="absolute bottom-4 sm:bottom-6 md:bottom-10 -left-8 sm:-left-10 md:-left-12 bg-white dark:bg-slate-800 shadow-xl rounded-xl px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 flex items-center gap-1.5 sm:gap-2 animate-float transition-colors duration-300"
              style={{
                animation: "float 3s ease-in-out infinite",
              }}
            >
              <i className="fas fa-layer-group text-blue-600 text-xs sm:text-sm md:text-base lg:text-lg"></i>
              <span className="font-medium text-gray-700 dark:text-gray-300 text-[10px] sm:text-xs md:text-sm">Full Stack</span>
            </div>
          </div>
        </div>
      </section>

      {/*  ABOUT */}
      <section
        id="about"
        className="py-12 sm:py-16 md:py-20 lg:py-24 bg-white dark:bg-slate-800 scroll-mt-16 sm:scroll-mt-20 transition-colors duration-300">
        <div className="max-w-[1200px] w-[92%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-start">
          <div>
            <span className="inline-flex items-center px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs sm:text-sm font-semibold mb-3 sm:mb-4 transition-colors duration-300">
              <i className="fas fa-user mr-1.5 sm:mr-2"></i>
              About Me
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-3 sm:mb-4 transition-colors duration-300">
              Who I Am
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-6 sm:leading-7 text-sm sm:text-base md:text-lg mb-3 sm:mb-4 transition-colors duration-300">
              I'm a <strong className="text-slate-900 dark:text-white">B.Tech Information Technology</strong> student at
              <strong className="text-slate-900 dark:text-white"> Priyadarshini College of Engineering, Nagpur</strong> with a
              passion for software development and Full-Stack Web Development.
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-6 sm:leading-7 md:leading-8 text-sm sm:text-base md:text-lg transition-colors duration-300">
              I enjoy building responsive, scalable, and user-friendly web
              applications while continuously improving my technical skills through
              real-world projects. I'm currently seeking opportunities to grow as a
              <strong className="text-slate-900 dark:text-white"> Software Engineer</strong>.
            </p>
            <div className="grid grid-cols-3 gap-3 sm:gap-4 md:gap-5 mt-6 sm:mt-8 md:mt-10">
              <div className="bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-xl p-3 sm:p-4 md:p-5 text-center shadow-sm hover:shadow-md transition-colors duration-300">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-blue-600">9.02</h3>
                <p className="text-[10px] sm:text-xs md:text-sm text-gray-500 dark:text-gray-400 mt-0.5 sm:mt-1">CGPA</p>
              </div>
              <div className="bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-xl p-3 sm:p-4 md:p-5 text-center shadow-sm hover:shadow-md transition-colors duration-300">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-blue-600">100+</h3>
                <p className="text-[10px] sm:text-xs md:text-sm text-gray-500 dark:text-gray-400 mt-0.5 sm:mt-1">DSA Problems</p>
              </div>
              <div className="bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-xl p-3 sm:p-4 md:p-5 text-center shadow-sm hover:shadow-md transition-colors duration-300">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-blue-600">1+</h3>
                <p className="text-[10px] sm:text-xs md:text-sm text-gray-500 dark:text-gray-400 mt-0.5 sm:mt-1">Live Project</p>
              </div>
            </div>
          </div>
          <div className="flex justify-center mt-6 sm:mt-0">
            <div className="relative">
              <div className="absolute -inset-3 sm:-inset-4 bg-gradient-to-r from-blue-300 to-purple-300 dark:from-blue-500 dark:to-purple-500 opacity-20 blur-2xl sm:blur-3xl rounded-2xl sm:rounded-3xl"></div>
              <div className="relative bg-white dark:bg-slate-800 rounded-2xl sm:rounded-3xl border border-gray-200 dark:border-slate-700 shadow-xl p-4 sm:p-6 md:p-8 w-full max-w-[380px] sm:max-w-[420px] transition-colors duration-300">
                <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6 md:mb-8">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-2xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center transition-colors duration-300">
                    <i className="fas fa-laptop-code text-base sm:text-xl md:text-2xl text-blue-600 dark:text-blue-400"></i>
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg md:text-xl font-bold text-slate-900 dark:text-white transition-colors duration-300">
                      Arti Thakur
                    </h3>
                    <p className="text-xs sm:text-sm md:text-base text-gray-500 dark:text-gray-400">
                      Full-Stack Developer
                    </p>
                  </div>
                </div>
                <div className="space-y-2 sm:space-y-3 md:space-y-4">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <i className="fas fa-graduation-cap text-purple-600 dark:text-purple-400 w-4 sm:w-5 text-sm sm:text-base"></i>
                    <span className="text-xs sm:text-sm md:text-base text-slate-600 dark:text-slate-300">B.Tech Information Technology</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <i className="fas fa-map-marker-alt text-red-500 w-4 sm:w-5 text-sm sm:text-base"></i>
                    <span className="text-xs sm:text-sm md:text-base text-slate-600 dark:text-slate-300">Nagpur, Maharashtra</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <i className="fas fa-code text-blue-600 dark:text-blue-400 w-4 sm:w-5 text-sm sm:text-base"></i>
                    <span className="text-xs sm:text-sm md:text-base text-slate-600 dark:text-slate-300">Full-Stack Web Development</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <i className="fas fa-lightbulb text-yellow-500 w-4 sm:w-5 text-sm sm:text-base"></i>
                    <span className="text-xs sm:text-sm md:text-base text-slate-600 dark:text-slate-300">Problem Solving & Clean Code</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <i className="fas fa-briefcase text-green-600 dark:text-green-400 w-4 sm:w-5 text-sm sm:text-base"></i>
                    <span className="text-xs sm:text-sm md:text-base text-slate-600 dark:text-slate-300">Open to Internship Opportunities</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*  SKILLS  */}
      <section
        id="skills"
        className="min-h-[85vh] lg:min-h-screen bg-slate-50 dark:bg-slate-900 scroll-mt-16 py-6 sm:py-8 md:py-10 transition-colors duration-300"
      >
        <div className="max-w-[1200px] w-[92%] mx-auto">
          <div className="text-center mb-6 sm:mb-8 md:mb-10">
            <span className="inline-flex items-center px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs sm:text-sm font-semibold mb-2 sm:mb-3 transition-colors duration-300">
              <i className="fas fa-code mr-1.5 sm:mr-2"></i>
              Technical Skills
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-1 sm:mb-2 transition-colors duration-300">
              Skills & Technologies
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base md:text-lg">
              Technologies I use to build modern web applications
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 mt-6 sm:mt-8">
            <div className="skill-card bg-white dark:bg-slate-800 p-4 sm:p-5 md:p-6 rounded-2xl shadow-md border border-gray-100 dark:border-slate-700 hover:shadow-lg transition-colors duration-300">
              <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                <div className="skill-icon bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center transition-colors duration-300">
                  <i className="fas fa-code text-base sm:text-xl"></i>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-slate-900 dark:text-white transition-colors duration-300">
                    Programming
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-[10px] sm:text-xs md:text-sm">
                    Core programming & problem solving
                  </p>
                </div>
              </div>
              <div className="chips flex flex-wrap gap-1.5 sm:gap-2">
                <span className="bg-gray-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">Java</span>
                <span className="bg-gray-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">JavaScript</span>
                <span className="bg-gray-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">DSA</span>
                <span className="bg-gray-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">OOP</span>
              </div>
            </div>
            <div className="skill-card bg-white dark:bg-slate-800 p-4 sm:p-5 md:p-6 rounded-2xl shadow-md border border-gray-100 dark:border-slate-700 hover:shadow-lg transition-colors duration-300">
              <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                <div className="skill-icon bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400 w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center transition-colors duration-300">
                  <i className="fab fa-react text-base sm:text-xl"></i>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-slate-900 dark:text-white transition-colors duration-300">
                    Frontend
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-[10px] sm:text-xs md:text-sm">
                    Responsive & interactive UI
                  </p>
                </div>
              </div>
              <div className="chips flex flex-wrap gap-1.5 sm:gap-2">
                <span className="bg-gray-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">React</span>
                <span className="bg-gray-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">HTML5</span>
                <span className="bg-gray-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">CSS3</span>
                <span className="bg-gray-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">Tailwind</span>
                <span className="bg-gray-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">Vite</span>
              </div>
            </div>
            <div className="skill-card bg-white dark:bg-slate-800 p-4 sm:p-5 md:p-6 rounded-2xl shadow-md border border-gray-100 dark:border-slate-700 hover:shadow-lg transition-colors duration-300">
              <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                <div className="skill-icon bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center transition-colors duration-300">
                  <i className="fas fa-server text-base sm:text-xl"></i>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-slate-900 dark:text-white transition-colors duration-300">
                    Backend
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-[10px] sm:text-xs md:text-sm">
                    APIs & server development
                  </p>
                </div>
              </div>
              <div className="chips flex flex-wrap gap-1.5 sm:gap-2">
                <span className="bg-gray-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">Node.js</span>
                <span className="bg-gray-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">Express</span>
                <span className="bg-gray-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">REST API</span>
                <span className="bg-gray-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">JWT</span>
              </div>
            </div>
            <div className="skill-card bg-white dark:bg-slate-800 p-4 sm:p-5 md:p-6 rounded-2xl shadow-md border border-gray-100 dark:border-slate-700 hover:shadow-lg transition-colors duration-300">
              <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                <div className="skill-icon bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center transition-colors duration-300">
                  <i className="fas fa-database text-base sm:text-xl"></i>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-slate-900 dark:text-white transition-colors duration-300">
                    Database
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-[10px] sm:text-xs md:text-sm">
                    Data storage & management
                  </p>
                </div>
              </div>
              <div className="chips flex flex-wrap gap-1.5 sm:gap-2">
                <span className="bg-gray-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">MongoDB</span>
                <span className="bg-gray-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">SQL</span>
              </div>
            </div>
            <div className="skill-card bg-white dark:bg-slate-800 p-4 sm:p-5 md:p-6 rounded-2xl shadow-md border border-gray-100 dark:border-slate-700 hover:shadow-lg transition-colors duration-300">
              <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                <div className="skill-icon bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center transition-colors duration-300">
                  <i className="fas fa-tools text-base sm:text-xl"></i>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-slate-900 dark:text-white transition-colors duration-300">
                    Developer Tools
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-[10px] sm:text-xs md:text-sm">
                    Development workflow
                  </p>
                </div>
              </div>
              <div className="chips flex flex-wrap gap-1.5 sm:gap-2">
                <span className="bg-gray-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">Git</span>
                <span className="bg-gray-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">GitHub</span>
                <span className="bg-gray-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">Postman</span>
                <span className="bg-gray-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">VS Code</span>
              </div>
            </div>
            <div className="skill-card bg-white dark:bg-slate-800 p-4 sm:p-5 md:p-6 rounded-2xl shadow-md border border-gray-100 dark:border-slate-700 hover:shadow-lg transition-colors duration-300">
              <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                <div className="skill-icon bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center transition-colors duration-300">
                  <i className="fas fa-cloud text-base sm:text-xl"></i>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-slate-900 dark:text-white transition-colors duration-300">
                    Deployment
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-[10px] sm:text-xs md:text-sm">
                    Cloud hosting platforms
                  </p>
                </div>
              </div>
              <div className="chips flex flex-wrap gap-1.5 sm:gap-2">
                <span className="bg-gray-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">Cloudinary</span>
                <span className="bg-gray-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">Railway</span>
                <span className="bg-gray-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">Render</span>
                <span className="bg-gray-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">Vercel</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CERTIFICATES  */}
      <section
        id="certificates"
        className="min-h-[85vh] lg:min-h-screen bg-slate-50 dark:bg-slate-900 scroll-mt-16 py-6 sm:py-8 md:py-10 transition-colors duration-300"
      >
        <div className="max-w-[1200px] w-[92%] mx-auto">
          <div className="text-center mb-8 sm:mb-10 md:mb-14">
            <span className="inline-flex items-center px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs sm:text-sm font-semibold mb-3 sm:mb-4 transition-colors duration-300">
              <i className="fas fa-award mr-1.5 sm:mr-2"></i>
              Certifications
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-2 sm:mb-3 transition-colors duration-300">
              Professional Certifications
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base md:text-lg">
              Certifications that validate my technical knowledge and development skills.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            <div className="group relative bg-white dark:bg-slate-800 rounded-2xl sm:rounded-3xl border border-gray-200 dark:border-slate-700 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden">
              <div className="h-1.5 sm:h-2 bg-gradient-to-r from-blue-600 to-purple-600"></div>
              <div className="p-5 sm:p-6 md:p-8">
                <div className="flex items-center gap-3 sm:gap-4 md:gap-5">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-2xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center transition-colors duration-300">
                    <i className="fas fa-laptop-code text-xl sm:text-2xl md:text-3xl text-blue-600 dark:text-blue-400"></i>
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-slate-900 dark:text-white transition-colors duration-300">
                      Full Stack Web Development
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm md:text-base mt-0.5 sm:mt-1">
                      Apna College • Jan 2025
                    </p>
                  </div>
                </div>
                <p className="mt-3 sm:mt-4 md:mt-6 text-gray-600 dark:text-gray-300 leading-6 sm:leading-7 text-sm sm:text-base transition-colors duration-300">
                  Comprehensive training in MERN Stack development including
                  React.js, Node.js, Express.js, MongoDB, REST APIs and responsive web applications.
                </p>
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-3 sm:mt-4 md:mt-6">
                  <span className="cert-chip bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">React</span>
                  <span className="cert-chip bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">Node.js</span>
                  <span className="cert-chip bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">Express</span>
                  <span className="cert-chip bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">MongoDB</span>
                </div>
                <a
                  href="https://drive.google.com/file/d/1rv0CJ8koPxW23r1C3JV6yDopESMTD2ji/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center mt-4 sm:mt-6 md:mt-8 px-4 sm:px-5 py-2 sm:py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition text-sm sm:text-base"
                >
                  <i className="fas fa-external-link-alt mr-1.5 sm:mr-2"></i>
                  View Certificate
                </a>
              </div>
            </div>
            <div className="group relative bg-white dark:bg-slate-800 rounded-2xl sm:rounded-3xl border border-gray-200 dark:border-slate-700 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden">
              <div className="h-1.5 sm:h-2 bg-gradient-to-r from-blue-600 to-purple-600"></div>
              <div className="p-5 sm:p-6 md:p-8">
                <div className="flex items-center gap-3 sm:gap-4 md:gap-5">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-2xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center transition-colors duration-300">
                    <i className="fas fa-code text-xl sm:text-2xl md:text-3xl text-purple-600 dark:text-purple-400"></i>
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-slate-900 dark:text-white transition-colors duration-300">
                      DSA with Java
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm md:text-base mt-0.5 sm:mt-1">
                      Apna College • Mar 2025
                    </p>
                  </div>
                </div>
                <p className="mt-3 sm:mt-4 md:mt-6 text-gray-600 dark:text-gray-300 leading-6 sm:leading-7 text-sm sm:text-base transition-colors duration-300">
                  Learned Data Structures & Algorithms using Java with emphasis on
                  problem solving, algorithm design and object-oriented programming.
                </p>
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-3 sm:mt-4 md:mt-6">
                  <span className="cert-chip bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">Java</span>
                  <span className="cert-chip bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">DSA</span>
                  <span className="cert-chip bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">Algorithms</span>
                  <span className="cert-chip bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">OOP</span>
                </div>
                <a
                  href="https://drive.google.com/file/d/1rtVadNslr9OnpLp_5Ame04t-Typ4oa0X/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center mt-4 sm:mt-6 md:mt-8 px-4 sm:px-5 py-2 sm:py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition text-sm sm:text-base"
                >
                  <i className="fas fa-external-link-alt mr-1.5 sm:mr-2"></i>
                  View Certificate
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*  PROJECTS  */}
      <section
        id="projects"
        className="min-h-[85vh] lg:min-h-screen bg-slate-50 dark:bg-slate-900 scroll-mt-16 py-6 sm:py-8 md:py-10 transition-colors duration-300"
      >
        <div className="max-w-[1200px] w-[92%] mx-auto">
          <div className="text-center mb-6 sm:mb-8 md:mb-10">
            <span className="inline-flex items-center px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs sm:text-sm font-semibold mb-2 sm:mb-3 transition-colors duration-300">
              <i className="fas fa-folder-open mr-1.5 sm:mr-2"></i>
              Featured Project
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-1 sm:mb-2 transition-colors duration-300">
              EduScheduler
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base md:text-lg">
              Smart College Timetable Management System
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 items-center">
            <div>
              <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
                <span className="project-chip bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">React.js</span>
                <span className="project-chip bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">Node.js</span>
                <span className="project-chip bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">Express.js</span>
                <span className="project-chip bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">MongoDB</span>
                <span className="project-chip bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">Tailwind CSS</span>
                <span className="project-chip bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs md:text-sm transition-colors duration-300">REST API</span>
              </div>
              <p className="text-gray-600 dark:text-gray-300 leading-6 sm:leading-7 text-sm sm:text-base mb-4 sm:mb-6 transition-colors duration-300">
                EduScheduler is a MERN Stack web application developed to automate
                college timetable management. It helps administrators manage
                classrooms, faculty, subjects and student batches while generating
                conflict-free timetables through a responsive dashboard.
              </p>
              <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm md:text-base text-slate-700 dark:text-slate-300">
                  <i className="fas fa-check-circle text-green-500 text-sm sm:text-base"></i>
                  <span>Role-based Authentication (Admin, Faculty & User)</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm md:text-base text-slate-700 dark:text-slate-300">
                  <i className="fas fa-check-circle text-green-500 text-sm sm:text-base"></i>
                  <span>Faculty, Classroom & Subject Management</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm md:text-base text-slate-700 dark:text-slate-300">
                  <i className="fas fa-check-circle text-green-500 text-sm sm:text-base"></i>
                  <span>Conflict-free Timetable Generation</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm md:text-base text-slate-700 dark:text-slate-300">
                  <i className="fas fa-check-circle text-green-500 text-sm sm:text-base"></i>
                  <span>Responsive Dashboard & Analytics</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                <a
                  href="https://classroom-roan-eta.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-4 sm:px-5 py-2 sm:py-3 rounded-xl bg-blue-600 text-white font-semibold shadow-md hover:bg-blue-700 hover:-translate-y-0.5 transition-all text-xs sm:text-sm md:text-base"
                >
                  <i className="fas fa-external-link-alt mr-1.5 sm:mr-2"></i>
                  Live Demo
                </a>
                <a
                  href="https://github.com/Aaru3453/EduScheduler"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-4 sm:px-5 py-2 sm:py-3 rounded-xl border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-200 font-semibold shadow-sm hover:bg-gray-100 dark:hover:bg-slate-700 hover:-translate-y-0.5 transition-all text-xs sm:text-sm md:text-base"
                >
                  <i className="fab fa-github mr-1.5 sm:mr-2"></i>
                  GitHub
                </a>
              </div>
            </div>
            <div className="mt-6 lg:mt-0">
              <div
                onClick={() => setShowImage(true)}
                className="rounded-2xl sm:rounded-3xl bg-white dark:bg-slate-800 p-2 sm:p-3 shadow-2xl border border-gray-200 dark:border-slate-700 hover:shadow-blue-200/50 hover:scale-[1.02] transition duration-300 cursor-pointer"
              >
                <img
                  src={dashboard}
                  alt="EduScheduler Dashboard"
                  className="w-full rounded-xl sm:rounded-2xl object-cover"
                />
                <p className="text-center text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-2 sm:mt-3">
                  Click to view full image
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {showImage && (
        <div
          className="fixed inset-0 z-[9999] bg-black/80 flex items-center justify-center p-3 sm:p-4 md:p-6"
          onClick={() => setShowImage(false)}
        >
          <button
            onClick={() => setShowImage(false)}
            className="absolute top-3 sm:top-4 md:top-6 right-4 sm:right-6 md:right-8 text-white text-2xl sm:text-3xl md:text-4xl hover:text-red-400 transition"
          >
            &times;
          </button>
          <img
            src={dashboard}
            alt="EduScheduler Dashboard"
            className="max-w-[95vw] max-h-[90vh] rounded-xl sm:rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/*  EDUCATION  */}
      <section
        id="education"
        className="min-h-[85vh] lg:min-h-screen bg-slate-50 dark:bg-slate-900 scroll-mt-16 py-6 sm:py-8 md:py-10 transition-colors duration-300"
      >
        <div className="max-w-[1200px] w-[92%] mx-auto">
          <div className="text-center mb-6 sm:mb-8 md:mb-10">
            <span className="inline-flex items-center px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs sm:text-sm font-semibold mb-2 sm:mb-3 transition-colors duration-300">
              <i className="fas fa-graduation-cap mr-1.5 sm:mr-2"></i>
              Education
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white transition-colors duration-300">
              Academic Journey
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm md:text-base mt-1 sm:mt-2">
              My educational background and academic performance
            </p>
          </div>
          <div className="space-y-4 sm:space-y-6">
            <div className="group bg-white dark:bg-slate-800 rounded-2xl sm:rounded-3xl border border-gray-200 dark:border-slate-700 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-4 sm:p-5 md:p-7">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 sm:gap-6">
                <div className="flex items-start gap-3 sm:gap-4 md:gap-5">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-2xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center text-lg sm:text-xl md:text-2xl transition-colors duration-300">
                    <i className="fas fa-university"></i>
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-slate-900 dark:text-white transition-colors duration-300">
                      B.Tech Information Technology
                    </h3>
                    <p className="text-blue-600 dark:text-blue-400 font-semibold text-xs sm:text-sm md:text-base mt-0.5 sm:mt-1 transition-colors duration-300">
                      Priyadarshini College of Engineering, Nagpur
                    </p>
                    <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm md:text-base mt-1 sm:mt-2">
                      2023 – 2027
                    </p>
                  </div>
                </div>
                <div className="flex gap-2 sm:gap-3 flex-wrap">
                  <span className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 font-semibold text-[10px] sm:text-xs md:text-sm transition-colors duration-300">
                    CGPA : 9.02 / 10
                  </span>
                  <span className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 font-semibold text-[10px] sm:text-xs md:text-sm transition-colors duration-300">
                    Pursuing
                  </span>
                </div>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
              <div className="group bg-white dark:bg-slate-800 rounded-2xl sm:rounded-3xl border border-gray-200 dark:border-slate-700 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-4 sm:p-5 md:p-7">
                <div className="flex items-start gap-3 sm:gap-4 md:gap-5">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-2xl bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 flex items-center justify-center text-base sm:text-lg md:text-xl transition-colors duration-300">
                    <i className="fas fa-school"></i>
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-slate-900 dark:text-white transition-colors duration-300">
                      Higher Secondary (12th Class)
                    </h3>
                    <p className="text-blue-600 dark:text-blue-400 font-medium text-xs sm:text-sm md:text-base mt-0.5 sm:mt-1 transition-colors duration-300">
                      Maharashtra State Board
                    </p>
                    <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm md:text-base mt-1 sm:mt-2">
                      Ramkrishna Vidyalaya and Jr. College, Kurhadi
                    </p>
                    <div className="flex gap-2 sm:gap-3 mt-3 sm:mt-4 flex-wrap">
                      <span className="px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 text-[10px] sm:text-xs md:text-sm font-semibold transition-colors duration-300">
                        62.00%
                      </span>
                      <span className="px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 rounded-full bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 text-[10px] sm:text-xs md:text-sm transition-colors duration-300">
                        2023
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="group bg-white dark:bg-slate-800 rounded-2xl sm:rounded-3xl border border-gray-200 dark:border-slate-700 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-4 sm:p-5 md:p-7">
                <div className="flex items-start gap-3 sm:gap-4 md:gap-5">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-base sm:text-lg md:text-xl transition-colors duration-300">
                    <i className="fas fa-book-open"></i>
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-slate-900 dark:text-white transition-colors duration-300">
                      Secondary School (10th Class)
                    </h3>
                    <p className="text-blue-600 dark:text-blue-400 font-medium text-xs sm:text-sm md:text-base mt-0.5 sm:mt-1 transition-colors duration-300">
                      Maharashtra State Board
                    </p>
                    <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm md:text-base mt-1 sm:mt-2">
                      G.E.S. High School, Kawalewada
                    </p>
                    <div className="flex gap-2 sm:gap-3 mt-3 sm:mt-4 flex-wrap">
                      <span className="px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-[10px] sm:text-xs md:text-sm font-semibold transition-colors duration-300">
                        86.60%
                      </span>
                      <span className="px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 rounded-full bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 text-[10px] sm:text-xs md:text-sm transition-colors duration-300">
                        2021
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*  CONTACT  */}
      <section id="contact" className="min-h-[85vh] lg:min-h-screen bg-slate-50 dark:bg-slate-900 scroll-mt-16 py-6 sm:py-8 md:py-10 transition-colors duration-300">
        <div className="max-w-[1200px] w-[92%] mx-auto">
          <div className="text-center mb-6 sm:mb-8 md:mb-10">
            <span className="inline-flex items-center px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] sm:text-xs font-semibold mb-1.5 sm:mb-2 transition-colors duration-300">
              <i className="fas fa-phone-alt mr-1 sm:mr-1.5"></i>
              Contact
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white transition-colors duration-300">
              Get In Touch
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base mt-1">
              Have a question or want to work together? Let's connect!
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-6 sm:gap-6 md:gap-8 items-stretch">
            <div className="group relative bg-white dark:bg-slate-800 rounded-2xl p-4 sm:p-5 md:p-6 border border-gray-200 dark:border-slate-700 transition-all duration-500 hover:border-purple-400 hover:shadow-2xl hover:shadow-purple-100 hover:-translate-y-1 flex flex-col">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-400 to-purple-400 rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-all duration-500 -z-10"></div>
              <div className="flex items-center gap-2.5 sm:gap-3 mb-3 sm:mb-4">
                <div className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 rounded-xl border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-sm sm:text-base transition-colors duration-300">
                  <i className="fas fa-paper-plane"></i>
                </div>
                <div>
                  <h3 className="text-sm sm:text-base md:text-lg font-bold text-gray-800 dark:text-white transition-colors duration-300">Contact Information</h3>
                  <p className="text-gray-400 dark:text-gray-500 text-[8px] sm:text-[10px] uppercase tracking-wider font-semibold">Let's connect</p>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-5 border-l-2 border-purple-400 pl-2.5 sm:pl-3 transition-colors duration-300">
                I'm always open to new opportunities, collaborations, or just a friendly chat.
                Feel free to reach out through any of these channels.
              </p>
              <div className="flex flex-col gap-1.5 sm:gap-2 flex-1">
                <a href="mailto:aartithakur5991@gmail.com" className="group/item flex items-center gap-2 sm:gap-3 p-2 sm:p-2.5 bg-gray-50 dark:bg-slate-700/50 rounded-xl border border-gray-200 dark:border-slate-600 transition-all duration-300 hover:border-purple-400 hover:bg-white dark:hover:bg-slate-700 hover:shadow-lg hover:shadow-purple-100">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 min-w-[2rem] sm:min-w-[2.25rem] flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 rounded-xl text-indigo-600 dark:text-indigo-400 text-xs sm:text-sm transition-all duration-300 group-hover/item:scale-110">
                    <i className="fas fa-envelope"></i>
                  </div>
                  <div className="flex flex-col flex-1 min-w-0">
                    <span className="text-[8px] sm:text-[10px] uppercase tracking-wider text-gray-400 dark:text-gray-500 font-semibold">Email</span>
                    <span className="text-gray-700 dark:text-gray-300 text-[10px] sm:text-xs font-medium hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200 truncate">aartithakur5991@gmail.com</span>
                  </div>
                  <i className="fas fa-arrow-right text-gray-300 dark:text-gray-600 text-[8px] sm:text-[10px] opacity-0 group-hover/item:opacity-100 transition-all duration-300 group-hover/item:translate-x-1 flex-shrink-0"></i>
                </a>
                <a href="https://www.linkedin.com/in/arti-thakur-4a41aa342/" target="_blank" rel="noopener noreferrer" className="group/item flex items-center gap-2 sm:gap-3 p-2 sm:p-2.5 bg-gray-50 dark:bg-slate-700/50 rounded-xl border border-gray-200 dark:border-slate-600 transition-all duration-300 hover:border-purple-400 hover:bg-white dark:hover:bg-slate-700 hover:shadow-lg hover:shadow-purple-100">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 min-w-[2rem] sm:min-w-[2.25rem] flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 rounded-xl text-indigo-600 dark:text-indigo-400 text-xs sm:text-sm transition-all duration-300 group-hover/item:scale-110">
                    <i className="fab fa-linkedin-in"></i>
                  </div>
                  <div className="flex flex-col flex-1 min-w-0">
                    <span className="text-[8px] sm:text-[10px] uppercase tracking-wider text-gray-400 dark:text-gray-500 font-semibold">LinkedIn</span>
                    <span className="text-gray-700 dark:text-gray-300 text-[10px] sm:text-xs font-medium hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200 truncate">linkedin.com/in/artithakur</span>
                  </div>
                  <i className="fas fa-arrow-right text-gray-300 dark:text-gray-600 text-[8px] sm:text-[10px] opacity-0 group-hover/item:opacity-100 transition-all duration-300 group-hover/item:translate-x-1 flex-shrink-0"></i>
                </a>
                <a href="https://github.com/Aaru3453" target="_blank" rel="noopener noreferrer" className="group/item flex items-center gap-2 sm:gap-3 p-2 sm:p-2.5 bg-gray-50 dark:bg-slate-700/50 rounded-xl border border-gray-200 dark:border-slate-600 transition-all duration-300 hover:border-purple-400 hover:bg-white dark:hover:bg-slate-700 hover:shadow-lg hover:shadow-purple-100">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 min-w-[2rem] sm:min-w-[2.25rem] flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 rounded-xl text-indigo-600 dark:text-indigo-400 text-xs sm:text-sm transition-all duration-300 group-hover/item:scale-110">
                    <i className="fab fa-github"></i>
                  </div>
                  <div className="flex flex-col flex-1 min-w-0">
                    <span className="text-[8px] sm:text-[10px] uppercase tracking-wider text-gray-400 dark:text-gray-500 font-semibold">GitHub</span>
                    <span className="text-gray-700 dark:text-gray-300 text-[10px] sm:text-xs font-medium hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200 truncate">github.com/artithakur</span>
                  </div>
                  <i className="fas fa-arrow-right text-gray-300 dark:text-gray-600 text-[8px] sm:text-[10px] opacity-0 group-hover/item:opacity-100 transition-all duration-300 group-hover/item:translate-x-1 flex-shrink-0"></i>
                </a>
                <div className="group/item flex items-center gap-2 sm:gap-3 p-2 sm:p-2.5 bg-gray-50 dark:bg-slate-700/50 rounded-xl border border-gray-200 dark:border-slate-600 transition-all duration-300 hover:border-purple-400 hover:bg-white dark:hover:bg-slate-700 hover:shadow-lg hover:shadow-purple-100">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 min-w-[2rem] sm:min-w-[2.25rem] flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 rounded-xl text-indigo-600 dark:text-indigo-400 text-xs sm:text-sm transition-all duration-300 group-hover/item:scale-110">
                    <i className="fas fa-map-marker-alt"></i>
                  </div>
                  <div className="flex flex-col flex-1 min-w-0">
                    <span className="text-[8px] sm:text-[10px] uppercase tracking-wider text-gray-400 dark:text-gray-500 font-semibold">Location</span>
                    <span className="text-gray-700 dark:text-gray-300 text-[10px] sm:text-xs font-medium">Nagpur, India</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800 rounded-full mt-3 sm:mt-4 self-start transition-all duration-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-emerald-600 dark:text-emerald-400 text-[10px] sm:text-xs font-medium">Available for opportunities</span>
              </div>
            </div>
            <div className="group relative bg-white dark:bg-slate-800 rounded-2xl p-4 sm:p-5 md:p-6 border border-gray-200 dark:border-slate-700 transition-all duration-500 hover:border-purple-400 hover:shadow-2xl hover:shadow-purple-100 hover:-translate-y-1 flex flex-col">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-400 to-purple-400 rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-all duration-500 -z-10"></div>
              <div className="flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-5">
                <div className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 rounded-xl border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-sm sm:text-base transition-colors duration-300">
                  <i className="fas fa-comment-dots"></i>
                </div>
                <div>
                  <h3 className="text-sm sm:text-base md:text-lg font-bold text-gray-800 dark:text-white transition-colors duration-300">Send a Message</h3>
                  <p className="text-gray-400 dark:text-gray-500 text-[8px] sm:text-[10px] uppercase tracking-wider font-semibold">I'll respond within 24 hours</p>
                </div>
              </div>
              <form className="flex flex-col gap-2.5 sm:gap-3 flex-1" onSubmit={handleSubmit} ref={formRef}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                  <div className="flex flex-col gap-0.5 sm:gap-1">
                    <label htmlFor="name" className="text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 transition-colors duration-300">
                      <i className="fas fa-user mr-1 text-indigo-500"></i>
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      placeholder="Arti Thakur"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-xl px-2.5 sm:px-3 py-2 sm:py-2.5 text-gray-700 dark:text-gray-200 font-sans text-xs sm:text-sm transition-all duration-300 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-200 focus:shadow-lg focus:shadow-purple-50 placeholder:text-gray-400 dark:placeholder:text-gray-500"
                    />
                  </div>
                  <div className="flex flex-col gap-0.5 sm:gap-1">
                    <label htmlFor="email" className="text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 transition-colors duration-300">
                      <i className="fas fa-envelope mr-1 text-indigo-500"></i>
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      placeholder="artithakur@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-xl px-2.5 sm:px-3 py-2 sm:py-2.5 text-gray-700 dark:text-gray-200 font-sans text-xs sm:text-sm transition-all duration-300 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-200 focus:shadow-lg focus:shadow-purple-50 placeholder:text-gray-400 dark:placeholder:text-gray-500"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-0.5 sm:gap-1">
                  <label htmlFor="subject" className="text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 transition-colors duration-300">
                    <i className="fas fa-tag mr-1 text-indigo-500"></i>
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    id="subject"
                    placeholder="Project Collaboration"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-xl px-2.5 sm:px-3 py-2 sm:py-2.5 text-gray-700 dark:text-gray-200 font-sans text-xs sm:text-sm transition-all duration-300 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-200 focus:shadow-lg focus:shadow-purple-50 placeholder:text-gray-400 dark:placeholder:text-gray-500"
                  />
                </div>
                <div className="flex flex-col gap-0.5 sm:gap-1">
                  <label htmlFor="message" className="text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 transition-colors duration-300">
                    <i className="fas fa-comment mr-1 text-indigo-500"></i>
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    rows="3"
                    placeholder="Tell me about your project, idea, or opportunity..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-xl px-2.5 sm:px-3 py-2 sm:py-2.5 text-gray-700 dark:text-gray-200 font-sans text-xs sm:text-sm transition-all duration-300 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-200 focus:shadow-lg focus:shadow-purple-50 placeholder:text-gray-400 dark:placeholder:text-gray-500 resize-y min-h-[60px] sm:min-h-[70px] max-h-[100px] sm:max-h-[120px]"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="group/btn relative w-full inline-flex items-center justify-center px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl font-semibold transition-all duration-300 bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-200 hover:shadow-xl hover:shadow-purple-300 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 focus:ring-offset-white disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none overflow-hidden text-xs sm:text-sm"
                  disabled={isLoading}
                >
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500"></span>
                  <span className="relative flex items-center justify-center gap-1.5 sm:gap-2">
                    <i className={`fas ${isLoading ? 'fa-spinner fa-spin' : 'fa-paper-plane'}`}></i>
                    {isLoading ? 'Sending...' : 'Send Message'}
                  </span>
                </button>
                {formStatus === 'success' && (
                  <div className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800 rounded-xl text-emerald-600 dark:text-emerald-400 animate-fade-in text-[10px] sm:text-sm transition-colors duration-300">
                    <i className="fas fa-check-circle"></i>
                    <span>Message sent successfully!</span>
                  </div>
                )}
                {formStatus === 'error' && (
                  <div className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-xl text-red-600 dark:text-red-400 animate-fade-in text-[10px] sm:text-sm transition-colors duration-300">
                    <i className="fas fa-exclamation-circle"></i>
                    <span>Please fill in all required fields.</span>
                  </div>
                )}
                <p className="text-center text-gray-400 dark:text-gray-500 text-[8px] sm:text-[10px] flex items-center justify-center gap-1 sm:gap-1.5">
                  <i className="fas fa-lock text-[6px] sm:text-[8px]"></i>
                  Your information will never be shared with third parties.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER  */}
      <footer className="relative border-t-2 border-slate-400 dark:border-slate-700 bg-gradient-to-b from-white dark:from-slate-800 to-slate-50 dark:to-slate-900 overflow-hidden transition-colors duration-300">
        <div className="absolute -top-20 left-0 w-48 sm:w-72 h-48 sm:h-72 bg-blue-200/20 dark:bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 right-0 w-48 sm:w-72 h-48 sm:h-72 bg-purple-200/20 dark:bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="relative max-w-[1200px] w-[92%] mx-auto py-8 sm:py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 md:gap-10 items-center">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2.5 sm:gap-3 mb-2 sm:mb-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white flex items-center justify-center text-lg sm:text-xl font-bold shadow-lg">
                  AT
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 dark:text-white transition-colors duration-300">
                    Arti Thakur
                  </h3>
                  <p className="text-[10px] sm:text-xs md:text-sm text-slate-500 dark:text-slate-400">
                    Full Stack Developer
                  </p>
                </div>
              </div>
              <p className="text-slate-600 dark:text-slate-300 leading-6 sm:leading-7 text-xs sm:text-sm md:text-base max-w-sm mx-auto md:mx-0 transition-colors duration-300">
                Passionate about building scalable web applications,
                solving real-world problems, and continuously learning
                modern technologies.
              </p>
            </div>
            <div className="text-center">
              <h4 className="font-semibold text-slate-900 dark:text-white mb-3 sm:mb-4 text-sm sm:text-base transition-colors duration-300">
                Quick Links
              </h4>
              <div className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-5 text-slate-600 dark:text-slate-300 text-xs sm:text-sm md:text-base">
                <a href="#about" className="hover:text-blue-600 dark:hover:text-blue-400 transition">About</a>
                <a href="#skills" className="hover:text-blue-600 dark:hover:text-blue-400 transition">Skills</a>
                <a href="#projects" className="hover:text-blue-600 dark:hover:text-blue-400 transition">Projects</a>
                <a href="#education" className="hover:text-blue-600 dark:hover:text-blue-400 transition">Education</a>
                <a href="#contact" className="hover:text-blue-600 dark:hover:text-blue-400 transition">Contact</a>
              </div>
            </div>
            <div className="text-center md:text-right">
              <h4 className="font-semibold text-slate-900 dark:text-white mb-3 sm:mb-4 text-sm sm:text-base transition-colors duration-300">
                Connect With Me
              </h4>
              <div className="flex justify-center md:justify-end gap-3 sm:gap-4">
                <a
                  href="https://github.com/Aaru3453"
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 shadow hover:shadow-lg hover:-translate-y-1 transition flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-black dark:hover:text-white"
                >
                  <i className="fab fa-github text-base sm:text-lg md:text-xl"></i>
                </a>
                <a
                  href="https://www.linkedin.com/in/arti-thakur-4a41aa342/"
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 shadow hover:shadow-lg hover:-translate-y-1 transition flex items-center justify-center text-blue-600 dark:text-blue-400"
                >
                  <i className="fab fa-linkedin-in text-base sm:text-lg md:text-xl"></i>
                </a>
                <a
                  href="mailto:aartithakur5991@gmail.com"
                  className="w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 shadow hover:shadow-lg hover:-translate-y-1 transition flex items-center justify-center text-red-500 dark:text-red-400"
                >
                  <i className="fas fa-envelope text-base sm:text-lg md:text-xl"></i>
                </a>
              </div>
              <p className="mt-3 sm:mt-5 text-[10px] sm:text-xs md:text-sm text-slate-500 dark:text-slate-400 transition-colors duration-300">
                Open to Internship Opportunities
              </p>
            </div>
          </div>
          <div className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t-2 border-slate-400 dark:border-slate-700 flex flex-col md:flex-row items-center justify-between gap-2 sm:gap-3">
            <p className="text-[10px] sm:text-xs md:text-sm text-slate-500 dark:text-slate-400 text-center md:text-left transition-colors duration-300">
              © {new Date().getFullYear()} <span className="font-semibold text-slate-700 dark:text-slate-300">Arti Thakur</span>. All Rights Reserved.
            </p>
            <p className="flex items-center justify-center gap-1 text-[10px] sm:text-xs md:text-sm text-slate-500 dark:text-slate-400">
              Designed & Developed with
              <FaHeart className="text-red-500 text-xs sm:text-sm animate-pulse" />
              using React + Tailwind CSS
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;