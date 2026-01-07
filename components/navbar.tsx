"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState("dark");

  // Scroll effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Theme effect
  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  // Toggle theme
  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <>
      <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-glow"></div>
        <div className="nav-container">

          {/* LOGO */}
          <a href="/" className="logo">
            <span className="logo-text">Raj</span>
            <span className="logo-dot">.</span>
          </a>

          {/* DESKTOP LINKS */}
          <nav className="nav-links">
            <a href="#about" className="nav-link">
              <span>About</span>
            </a>
            <a href="#skills" className="nav-link">
              <span>Skills</span>
            </a>
            <a href="#experience" className="nav-link">
              <span>Experience</span>
            </a>
            <a href="#contact" className="nav-link">
              <span>Contact</span>
            </a>
          </nav>

          {/* ACTIONS */}
          <div className="actions">
            <button className="theme-btn" onClick={toggleTheme}>
              <span className="theme-icon">{theme === "dark" ? "☀️" : "🌙"}</span>
            </button>

            <a href="#contact" className="cta">
              <span>Hire Me</span>
              <div className="cta-glow"></div>
            </a>

            <button className="menu-btn" onClick={() => setOpen(!open)}>
              <span className={open ? "active" : ""} />
              <span className={open ? "active" : ""} />
              <span className={open ? "active" : ""} />
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        <div className={`mobile-menu ${open ? "open" : ""}`}>
          <a href="#about" onClick={() => setOpen(false)}>About</a>
          <a href="#skills" onClick={() => setOpen(false)}>Skills</a>
          <a href="#experience" onClick={() => setOpen(false)}>Experience</a>
          <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
        </div>
      </header>

      {/* DEMO CONTENT */}
      <div className="demo-content">
        <h1>Scroll to see the navbar magic ✨</h1>
        <p>The navbar transforms with a glassmorphic effect</p>
      </div>

      {/* GLOBAL THEME COLORS */}
      <style jsx global>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          transition: background 0.3s ease, color 0.3s ease;
        }

        body[data-theme="dark"] {
          background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%);
          color: #ffffff;
          min-height: 200vh;
        }

        body[data-theme="light"] {
          background: linear-gradient(135deg, #f1f5f9 0%, #e0e7ff 100%);
          color: #1e293b;
          min-height: 200vh;
        }
      `}</style>

      {/* NAVBAR STYLES */}
      <style jsx>{`
        .navbar {
          position: fixed;
          width: 100%;
          top: 0;
          z-index: 1000;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          padding: 12px 0;
        }

        .navbar::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: transparent;
          transition: all 0.4s ease;
        }

        .navbar.scrolled::before {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        }

        body[data-theme="light"] .navbar.scrolled::before {
          background: rgba(255, 255, 255, 0.7);
          border-bottom: 1px solid rgba(0, 0, 0, 0.05);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
        }

        .nav-glow {
          position: absolute;
          top: -50%;
          left: 50%;
          transform: translateX(-50%);
          width: 600px;
          height: 200px;
          background: radial-gradient(circle, rgba(167, 139, 250, 0.15) 0%, transparent 70%);
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .navbar.scrolled .nav-glow {
          opacity: 1;
        }

        .nav-container {
          max-width: 1200px;
          margin: auto;
          padding: 0 32px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: relative;
          height: 64px;
        }

        .logo {
          font-size: 28px;
          font-weight: 900;
          text-decoration: none;
          color: inherit;
          display: flex;
          align-items: center;
          gap: 2px;
          position: relative;
          z-index: 10;
          transition: transform 0.3s ease;
        }

        .logo:hover {
          transform: scale(1.05);
        }

        .logo-text {
          background: linear-gradient(135deg, #a78bfa 0%, #60a5fa 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .logo-dot {
          color: #60a5fa;
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }

        .nav-links {
          display: flex;
          gap: 8px;
          position: relative;
        }

        .nav-link {
          text-decoration: none;
          font-size: 15px;
          font-weight: 500;
          color: inherit;
          padding: 10px 20px;
          border-radius: 12px;
          position: relative;
          transition: all 0.3s ease;
          overflow: hidden;
        }

        .nav-link::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(167, 139, 250, 0.1) 0%, rgba(96, 165, 250, 0.1) 100%);
          opacity: 0;
          transition: opacity 0.3s ease;
          border-radius: 12px;
        }

        .nav-link:hover::before {
          opacity: 1;
        }

        .nav-link span {
          position: relative;
          z-index: 1;
        }

        .actions {
          display: flex;
          align-items: center;
          gap: 12px;
          position: relative;
          z-index: 10;
        }

        .theme-btn {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          width: 44px;
          height: 44px;
          border-radius: 12px;
          font-size: 20px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
        }

        body[data-theme="light"] .theme-btn {
          background: rgba(0, 0, 0, 0.03);
          border: 1px solid rgba(0, 0, 0, 0.08);
        }

        .theme-btn:hover {
          transform: scale(1.1) rotate(15deg);
          background: rgba(167, 139, 250, 0.2);
        }

        .theme-icon {
          transition: transform 0.3s ease;
          display: block;
        }

        .cta {
          padding: 12px 28px;
          border-radius: 12px;
          background: linear-gradient(135deg, #a78bfa 0%, #60a5fa 100%);
          color: white;
          text-decoration: none;
          font-size: 15px;
          font-weight: 600;
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
          border: none;
          cursor: pointer;
        }

        .cta::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
          transition: left 0.5s ease;
        }

        .cta:hover::before {
          left: 100%;
        }

        .cta:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 24px rgba(167, 139, 250, 0.4);
        }

        .cta span {
          position: relative;
          z-index: 1;
        }

        .menu-btn {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 10px;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        body[data-theme="light"] .menu-btn {
          background: rgba(0, 0, 0, 0.03);
          border: 1px solid rgba(0, 0, 0, 0.08);
        }

        .menu-btn span {
          width: 24px;
          height: 2px;
          background: currentColor;
          transition: all 0.3s ease;
        }

        .menu-btn span.active:nth-child(1) {
          transform: rotate(45deg) translate(5px, 5px);
        }

        .menu-btn span.active:nth-child(2) {
          opacity: 0;
        }

        .menu-btn span.active:nth-child(3) {
          transform: rotate(-45deg) translate(7px, -7px);
        }

        .mobile-menu {
          display: none;
          flex-direction: column;
          gap: 8px;
          padding: 24px 32px;
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(20px);
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          max-height: 0;
          overflow: hidden;
          opacity: 0;
          transition: all 0.4s ease;
        }

        body[data-theme="light"] .mobile-menu {
          background: rgba(255, 255, 255, 0.8);
          border-top: 1px solid rgba(0, 0, 0, 0.05);
        }

        .mobile-menu.open {
          max-height: 400px;
          opacity: 1;
        }

        .mobile-menu a {
          font-size: 18px;
          text-decoration: none;
          color: inherit;
          padding: 12px 20px;
          border-radius: 10px;
          transition: all 0.3s ease;
          font-weight: 500;
        }

        .mobile-menu a:hover {
          background: rgba(167, 139, 250, 0.1);
          transform: translateX(8px);
        }

        .demo-content {
          padding-top: 200px;
          text-align: center;
          max-width: 800px;
          margin: 0 auto;
        }

        .demo-content h1 {
          font-size: 48px;
          font-weight: 800;
          margin-bottom: 16px;
          background: linear-gradient(135deg, #a78bfa 0%, #60a5fa 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .demo-content p {
          font-size: 20px;
          opacity: 0.7;
        }

        @media (max-width: 900px) {
          .nav-links,
          .cta {
            display: none;
          }

          .menu-btn {
            display: flex;
          }

          .mobile-menu {
            display: flex;
          }

          .nav-container {
            padding: 0 20px;
          }

          .demo-content h1 {
            font-size: 32px;
          }

          .demo-content p {
            font-size: 16px;
          }
        }
      `}</style>
    </>
  );
}