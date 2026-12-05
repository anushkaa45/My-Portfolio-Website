
import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaSun,
  FaMoon,
  FaEnvelope,
  FaArrowRight,
  FaExternalLinkAlt,
} from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import "./App.css";

function App() {
  const [theme, setTheme] = useState("dark");

  const profiles = [
    {
      name: "GitHub",
      description: "Projects & source code",
      icon: FaGithub,
      url: "https://github.com/anushkaa45",
    },
    {
      name: "LeetCode",
      description: "DSA & problem solving",
      icon: SiLeetcode,
      url: "https://leetcode.com/u/Anushka_khade11/",
    },
    {
      name: "LinkedIn",
      description: "Professional network",
      icon: FaLinkedin,
      url: "https://www.linkedin.com/in/anushka-khade",
    },
  ];

  const projects = [
    {
      number: "01",
      name: "TaskFlow",
      category: "Backend Development",
      description:
        "A task management application developed using Java and Spring Boot. Focused on authentication, project management, task organization and RESTful API development.",
      technologies: ["Java", "Spring Boot", "MySQL", "JWT", "REST API"],
      status: "In Development",
      github:
        "https://github.com/anushkaa45/TaskFlow---Task-Management-Project",
    },
    {
      number: "02",
      name: "DriveSphere",
      category: "Web Development",
      description:
        "A cloud storage web application focused on file exploration, file management and creating a user-friendly interface for organizing digital files.",
      technologies: ["React", "Vite", "JavaScript", "CSS"],
      status: "Development Project",
      github: "https://github.com/anushkaa45",
    },
  ];

  const skills = [
    "Java",
    "Spring Boot",
    "REST APIs",
    "MySQL",
    "React.js",
    "JavaScript",
    "HTML",
    "CSS",
    "Git & GitHub",
    "Data Structures & Algorithms",
    "Object-Oriented Programming",
    "DBMS",
  ];

  return (
    <main className={`portfolio ${theme === "light" ? "light" : ""}`}>
      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">
          AK<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            onClick={() =>
              setTheme(theme === "dark" ? "light" : "dark")
            }
            aria-label="Toggle color theme"
            title="Switch theme"
          >
            {theme === "dark" ? <FaSun /> : <FaMoon />}
          </button>

          <a href="#contact" className="nav-button">
            Let's Talk <FaArrowRight />
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="availability">
            <span className="status-dot"></span>
            Aspiring Software Engineer
          </div>

          <p className="intro">HELLO, I'M ANUSHKA</p>

          <h1>
            Building ideas
            <br />
            into <span>reality.</span>
          </h1>

          <h2>Java Developer <span>|</span> Backend Developer</h2>

          <p className="hero-description">
            I'm an Artificial Intelligence and Data Science engineering
            student passionate about software development, backend
            engineering and problem solving. I enjoy building real-world
            applications and continuously improving my technical skills.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Explore My Projects <FaArrowRight />
            </a>

            <a href="#contact" className="secondary-button">
              Contact Me <FaEnvelope />
            </a>
          </div>

          <div className="hero-socials">
            {profiles.map((profile) => {
              const Icon = profile.icon;

              return (
                <a
                  key={profile.name}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  <Icon />
                  <span>{profile.name}</span>
                  <FaExternalLinkAlt className="social-external" />
                </a>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* ABOUT */}
      <section className="section about-section" id="about">
        <div className="section-heading">
          <p className="section-label">GET TO KNOW ME</p>
          <h2>
            About <span>Me</span>
          </h2>
        </div>

        <div className="about-content">
          <div className="about-text">
            <h3>
              Passionate about technology and building things that matter.
            </h3>

            <p>
              I am an Artificial Intelligence and Data Science engineering
              student with a strong interest in software engineering and
              backend development.
            </p>

            <p>
              Currently, I am strengthening my Java and Spring Boot skills,
              developing practical projects and improving my problem-solving
              abilities through Data Structures and Algorithms.
            </p>

            <p>
              My goal is to become a skilled software engineer who can
              design, develop and build reliable applications.
            </p>
          </div>

          <div className="about-details">
            <div className="detail-item">
              <span>Education</span>
              <strong>Engineering - AIDS</strong>
            </div>

            <div className="detail-item">
              <span>Academic Performance</span>
              <strong>9.5 CGPA</strong>
            </div>

            <div className="detail-item">
              <span>Primary Language</span>
              <strong>Java</strong>
            </div>

            <div className="detail-item">
              <span>Current Focus</span>
              <strong>Backend Development</strong>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section skills-section" id="skills">
        <div className="section-heading">
          <p className="section-label">WHAT I WORK WITH</p>
          <h2>
            Technical <span>Skills</span>
          </h2>
          <p className="section-description">
            Technologies and concepts I use while learning and developing
            software.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <motion.div
              key={skill}
              className="skill-card"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04 }}
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section projects-section" id="projects">
        <div className="section-heading">
          <p className="section-label">MY RECENT WORK</p>
          <h2>
            Featured <span>Projects</span>
          </h2>
          <p className="section-description">
            Here are two projects that showcase my development journey,
            technical skills and passion for building practical software
            applications.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              <div className="project-top">
                <span className="project-number">{project.number}</span>
                <span className="project-status">{project.status}</span>
              </div>

              <p className="project-category">{project.category}</p>
              <h3>{project.name}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="technology-list">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                <FaGithub />
                View on GitHub
                <FaExternalLinkAlt />
              </a>
            </motion.article>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="section contact-section" id="contact">
        <div className="contact-box">
          <p className="section-label">HAVE A PROJECT IN MIND?</p>

          <h2>
            Let's build something
            <span> great together.</span>
          </h2>

          <p>
            I'm always interested in connecting with fellow developers,
            learning about opportunities and discussing exciting projects.
          </p>

          <div className="contact-buttons">
            <a
              href="mailto:anushkakhade4u@gmail.com"
              className="primary-button"
            >
              <FaEnvelope />
              Send Me an Email
            </a>

            <a
              href="https://www.linkedin.com/in/anushka-khade"
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-button"
            >
              <FaLinkedin />
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          AK<span>.</span>
        </a>

        <p>Designed & Built by Anushka Khade</p>

        <div className="footer-socials">
          <a
            href="https://github.com/anushkaa45"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/anushka-khade"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>
        </div>

        <p className="copyright">
          © 2026 All rights reserved.
        </p>
      </footer>
    </main>
  );
}

export default App;
