import { useState, useEffect } from 'react';
import './App.css';


import { Menu, X, Download, Mail, Github, Linkedin, Instagram, Facebook, Sparkles, Code, Palette, Layers, Zap, Star } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [showAllProjects, setShowAllProjects] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'services', 'skills', 'contact'];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const projects = [
    {
     
      title: 'Peak Finder Mobile App',
      description: 'Beautiful mobile application for discovering mountain peaks with intuitive UI and seamless navigation experience.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
      tags: ['Design', 'Frontend', 'Mobile UI']
    },
    {
     
      title: 'Peer to Peer Chat App',
      description: 'Real-time messaging platform with modern design aesthetics, featuring smooth animations and user-friendly interface.',
      image: 'https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=800&q=80',
      tags: ['Design', 'Frontend', 'Mobile UI']
    },
  

    {
      
      title: 'Student Tracker',
      description: 'Comprehensive student management system with clean interface for tracking progress, attendance, and performance metrics.',
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80',
      tags: ['Design', 'Frontend', 'Web App']
    } ,

    {

  title: 'Sudoku Solver',
  description: 'Interactive puzzle solver with elegant design, featuring step-by-step visualization and intuitive controls.',
  image: 'https://images.unsplash.com/photo-1581087659125-322b6be59e99?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',   // <-- WORKS 100%
  tags: ['Design', 'Frontend', 'Web App']
},


{


    title: 'Project ISGC',
    description: 'Desktop Graphing and Scientific Calculator built with C++ and SFML that performs advanced scientific calculations and allows interactive function plotting.',
  image:'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=800&q=8',
    tags: ['Design', 'Frontend', 'Desktop App']
  },

  {
     
    title: 'Portfolio Website',
    description: 'Personal portfolio website showcasing projects, skills, and experience with a modern and clean design.',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80',
    tags: ['Design', 'Frontend', 'Web App']
  }
  



    
  ];

  const services = [
    {
      icon: <Code className="w-8 h-8" />,
      title: 'Web Development',
      description: 'Building responsive, performant websites using modern technologies and best practices.'
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: 'UI/UX Design',
      description: 'Creating intuitive, user-centered designs that enhance digital experiences and drive engagement.'
    },
    {
      icon: <Layers className="w-8 h-8" />,
      title: 'Design Research & Strategy',
      description: 'Conducting user research and developing design strategies that align with business goals.'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Prototyping & Interaction Design',
      description: 'Crafting interactive prototypes that bring ideas to life and validate design concepts.'
    }
  ];

  const tools = [
    { name: 'Figma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
    { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
    { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
    { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
    { name: 'Tailwind', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
    { name: 'Github', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
    { name: 'CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original-wordmark.svg' },

    { name: 'Framer', icon: 'https://cdn.simpleicons.org/framer' },
    { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
    
  ];

  return (
    <div className="app-container">
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="grid-overlay" />
        <div className="stars-container">
          {[...Array(20)].map((_, i) => (
            <Star
              key={i}
              className="star"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`
              }}
            />
          ))}
        </div>
      </div>

      {/* Navigation */}
      <nav className="nav-bar">
        <div className="nav-content">
          <div className="logo" data-testid="logo">
            Dinisha
          </div>

          {/* Desktop Navigation */}
          <div className="nav-links-desktop">
            <button
              onClick={() => scrollToSection('about')}
              className={activeSection === 'about' ? 'active' : ''}
              data-testid="nav-about"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className={activeSection === 'projects' ? 'active' : ''}
              data-testid="nav-projects"
            >
              Projects
            </button>
            <button
              onClick={() => scrollToSection('skills')}
              className={activeSection === 'skills' ? 'active' : ''}
              data-testid="nav-skills"
            >
              Skills
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className={activeSection === 'contact' ? 'active' : ''}
              data-testid="nav-contact"
            >
              Contact me
            </button>
          </div>

          <div className="nav-actions">
            <button className="btn-gradient" data-testid="download-cv-btn">
              <Download className="w-4 h-4" />
              Download CV
            </button>
            <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)} data-testid="menu-toggle">
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="mobile-menu" data-testid="mobile-menu">
            <button onClick={() => scrollToSection('about')} data-testid="mobile-nav-about">About</button>
            <button onClick={() => scrollToSection('projects')} data-testid="mobile-nav-projects">Projects</button>
            <button onClick={() => scrollToSection('skills')} data-testid="mobile-nav-skills">Skills</button>
            <button onClick={() => scrollToSection('contact')} data-testid="mobile-nav-contact">Contact me</button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-section" data-testid="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title" data-testid="hero-title">
                Hi, I'm <span className="gradient-text">Dinisha!</span>
              </h1>
              <p className="hero-subtitle" data-testid="hero-subtitle">
                UI/UX Designer & Frontend Developer
              </p>
              <p className="hero-description" data-testid="hero-description">
                I craft beautiful, functional digital experiences that blend creativity with technical excellence.
                Passionate about creating intuitive interfaces that users love.
              </p>
              <button
                className="btn-gradient btn-large"
                onClick={() => scrollToSection('about')}
                data-testid="learn-more-btn"
              >
                Learn more
              </button>
            </div>
            <div className="hero-visual">
              <div className="floating-card">
                <Sparkles className="w-12 h-12 text-purple-400" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section" data-testid="about-section">
        <div className="container">
          <h2 className="section-title" data-testid="about-title">About Me</h2>
          <div className="about-content">
            <p className="about-text" data-testid="about-text">
              I’m a UI/UX designer and frontend developer who enjoys creating clean, modern, and user-friendly digital experiences. 
              I focus on designing interfaces that are easy to use and bringing them to life with smooth, responsive frontend development.
            </p>
            <p className="about-text">
              I believe that great design is invisible—it simply works. My goal is to create experiences that
              feel natural and intuitive while pushing the boundaries of what's possible on the web.
            </p>
            <button className="btn-gradient" data-testid="collaborate-btn">
              Let's Collaborate
            </button>
          </div>
        </div>
      </section>

      {/* Projects Section */}
     <section id="projects" className="section" data-testid="projects-section">
  <div className="container">
    <h2 className="section-title" data-testid="projects-title">Featured Projects</h2>
    <div className="projects-grid">
      {(showAllProjects ? projects : projects.slice(0, 3)).map((project, index) => (
        <div
          key={project.id}
          className="project-card"
          style={{ animationDelay: `${index * 0.1}s` }}
          data-testid={`project-card-${project.id}`}
        >
          <div className="project-number">{project.id}</div>
          <div className="project-image-container">
            <img src={project.image} alt={project.title} className="project-image" />
            <div className="project-overlay" />
          </div>
          <div className="project-content">
            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>
            <div className="project-tags">
              {project.tags.map((tag) => (
                <span key={tag} className="project-tag">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>

    {/* View More Projects Button */}
    {projects.length > 3 && (
      <div className="view-more-container">
        <button
          className="btn-outline"
          onClick={() => setShowAllProjects(!showAllProjects)}
        >
          {showAllProjects ? "View Less Projects" : "View More Projects"}
        </button>
      </div>
    )}
  </div>
</section>
      {/* Services Section */}
      <section id="services" className="section" data-testid="services-section">
        <div className="container">
          <h2 className="section-title" data-testid="services-title">Services</h2>
          <div className="services-grid">
            {services.map((service, index) => (
              <div
                key={index}
                className="service-card"
                style={{ animationDelay: `${index * 0.1}s` }}
                data-testid={`service-card-${index}`}
              >
                <div className="service-icon">{service.icon}</div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section" data-testid="skills-section">
        <div className="container">
          <h2 className="section-title" data-testid="skills-title">Tools I Use</h2>
          <div className="tools-grid">
            {tools.map((tool, index) => (
              <div
                key={index}
                className="tool-item"
                style={{ animationDelay: `${index * 0.05}s` }}
                data-testid={`tool-item-${index}`}
              >
                <img src={tool.icon} alt={tool.name} className="tool-icon" />
                <span className="tool-name">{tool.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section contact-section" data-testid="contact-section">
        <div className="container">
          <div className="contact-content">
            <h2 className="section-title" data-testid="contact-title">Let's Work Together</h2>
            <p className="contact-description" data-testid="contact-description">
              Have a project in mind? Let's discuss how we can bring your ideas to life with thoughtful design
              and expert development.
            </p>
            <button className="btn-gradient btn-large" data-testid="send-message-btn">
              <Mail className="w-5 h-5" />
              Send us a message
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" data-testid="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <h3 className="logo">Dinisha</h3>
            </div>
            <div className="footer-social">
              <a
    href="https://www.instagram.com/dinishhaaaaa"
    target="_blank"
    rel="noopener noreferrer"
    className="social-link"
    data-testid="social-instagram"
  >
    <Instagram className="w-5 h-5" />
  </a>
  
              <a href="https://www.facebook.com/dinisha.uprety"
    target="_blank"
    rel="noopener noreferrer"
    className="social-link"
    data-testid="social-instagram"
    >
                <Facebook className="w-5 h-5" />
              </a>


             <a href="https://www.linkedin.com/in/dinishauprety/"
    target="_blank"
    rel="noopener noreferrer"
    className="social-link"
    data-testid="social-instagram"
    >
                <Linkedin className="w-5 h-5" />
              </a>

              
              <a href="https://github.com/Dinishaaa"
    target="_blank"
    rel="noopener noreferrer"
    className="social-link"
    data-testid="social-instagram"
    >
                <Github className="w-5 h-5" />
              </a>
            </div>
            {/* <button className="btn-gradient" data-testid="hire-me-btn">
              Let's get connected
            </button> */}
            <p> Let's get connected</p>
          </div>
          <div className="footer-bottom">
            <p>© 2025 Dinisha. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
