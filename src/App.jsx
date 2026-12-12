import React, { useEffect, useRef, useState } from "react";

import {
  FiArrowUpRight,
  FiArrowDown,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMenu,
  FiX,
  FiDownload,
  FiCode,
  FiCloud,
  FiLayers,
  FiTerminal,
  FiSend,
  FiSun,
  FiMoon,
} from "react-icons/fi";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

import { PROFILE, TYPED_ROLES, marqueeItems, navItems } from "./portfolioData";
import { useReveal, useTyped, useActiveSection } from "./shared";
import About from "./pages/about";
import Skills from "./pages/skill";
import Projects from "./pages/projects";
//import Certificates from "./pages/certificate";
import Playground from "./pages/playground";
import Contact from "./pages/contact";

// ==========================================
// NAVBAR
// ==========================================

function Navbar({ active, theme, toggleTheme }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="scroll-progress" id="scroll-progress"></div>

      <nav className="nav-shell">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          pranay<span>.</span>dev
        </a>

        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
        >
          {theme === "dark" ? <FiSun /> : <FiMoon />}
        </button>

        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>

        <div className={`nav-links ${open ? "nav-open" : ""}`}>
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? "link-active" : ""}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}

          <a
            className="nav-resume"
            href={PROFILE.resume}
            target="_blank"
            rel="noreferrer"
          >
            Resume <FiDownload />
          </a>
        </div>
      </nav>
    </header>
  );
}

// ==========================================
// HERO
// ==========================================

function Hero() {
  const typed = useTyped(TYPED_ROLES);

  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-content">
        <div className="availability">
          <span></span>
          Open to internships &amp; entry-level opportunities
        </div>

        <p className="hero-kicker">HELLO, I'M {PROFILE.name.toUpperCase()}</p>

        <h1>
          Building <span>Applications.</span>
          <br />
          Automating <span>Infrastructure.</span>
          <br />
          Deploying to the <span>Cloud.</span>
        </h1>

        <p className="hero-typed" aria-live="polite">
          <FiTerminal /> <b>{typed}</b>
          <i className="caret"></i>
        </p>

        <p className="hero-description">
          Computer Engineering graduate with two live full-stack apps and
          hands-on AWS, Kubernetes and Terraform projects. I build useful
          products and the pipelines that deliver them.
        </p>

        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            Explore my work <FiArrowUpRight />
          </a>

          <a
            className="button button-secondary"
            href={PROFILE.resume}
            target="_blank"
            rel="noreferrer"
          >
            View resume <FiDownload />
          </a>

          <a
            className="button button-ghost"
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}&su=${encodeURIComponent("Job Opportunity - Pranay Thombre")}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Hire me <FiSend />
          </a>
        </div>

        <div className="hero-socials">
          <a href={PROFILE.github} target="_blank" rel="noreferrer">
            <FiGithub /> GitHub
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
            <FiLinkedin /> LinkedIn
          </a>
          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}&su=${encodeURIComponent("Contact - Pranay Thombre")}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiMail /> Email
          </a>
        </div>
      </div>

      <div className="hero-visual" aria-hidden="true">
        <div className="terminal">
          <div className="terminal-bar">
            <i></i>
            <i></i>
            <i></i>
            <span>~/pranay — demo</span>
          </div>

          <div className="terminal-body">
            <p>
              <em>$</em> whoami
            </p>
            <p className="out">pranay-thombre // full-stack · cloud · devops</p>

            <p>
              <em>$</em> docker build -t app:latest .
            </p>
            <p className="out ok">✓ image built</p>

            <p>
              <em>$</em> terraform apply -auto-approve
            </p>
            <p className="out ok">✓ apply complete</p>

            <p>
              <em>$</em> kubectl rollout status deploy/app
            </p>
            <p className="out ok">✓ successfully rolled out</p>

            <p>
              <em>$</em> <span className="caret"></span>
            </p>
          </div>
        </div>

        <div className="float-chip chip-one">
          <FiCloud /> AWS
        </div>
        <div className="float-chip chip-two">
          <FiLayers /> Kubernetes
        </div>
        <div className="float-chip chip-three">
          <FiCode /> React
        </div>
      </div>

      <a className="scroll-cue" href="#about">
        SCROLL <FiArrowDown />
      </a>
    </section>
  );
}

// ==========================================
// MARQUEE + STATS
// ==========================================

function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((item, i) => (
          <span key={`${item}-${i}`}>
            {item}
            <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  );
}

// ==========================================
// MAIN APP
// ==========================================

const SECTION_IDS = navItems.map((item) => item.id);

export default function App() {
  const glowRef = useRef(null);
  const active = useActiveSection(SECTION_IDS);

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("theme") || "dark";
    } catch {
      return "dark";
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // storage blocked: the theme still works for this visit
    }
  }, [theme]);

  const toggleTheme = () =>
    setTheme((current) => (current === "dark" ? "light" : "dark"));

  useReveal();

  useEffect(() => {
    const onScroll = () => {
      const bar = document.getElementById("scroll-progress");
      if (!bar) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
      bar.style.width = `${pct}%`;
    };

    const onMove = (event) => {
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMove, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div className="portfolio-app">
      <div className="aurora" aria-hidden="true">
        <i className="blob blob-a"></i>
        <i className="blob blob-b"></i>
        <i className="blob blob-c"></i>
      </div>
      <div className="grid-bg" aria-hidden="true"></div>
      <div className="cursor-glow" ref={glowRef} aria-hidden="true"></div>

      <Navbar active={active} theme={theme} toggleTheme={toggleTheme} />

      <main>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Projects />
        <Playground />
        <Contact />
      </main>

      <footer className="site-footer">
        <a className="brand" href="#home">
          pranay<span>.</span>dev
        </a>
        <p>Designed &amp; developed by {PROFILE.name}</p>
        <span>© {new Date().getFullYear()} · Built with React</span>
      </footer>

      <ToastContainer position="bottom-right" theme={theme} />
      <a className="back-top" href="#home" aria-label="Back to top">
        ↑
      </a>
    </div>
  );
}
