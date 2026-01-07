"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <>
      <section className="hero">
        <div className="container">
          
          {/* LEFT CONTENT */}
          <motion.div
            className="left"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            <p className="tag">MBA Graduate • 2025</p>

            <h1>
              Hi, I’m <span>Raj Bhadauria</span>
            </h1>

            <h2>Business Management | Strategy | Growth</h2>

            <p className="desc">
              MBA graduate with a strong interest in business strategy,
              operations, and digital growth. Passionate about solving
              real-world business problems and building impactful solutions.
            </p>

            <div className="buttons">
              <a href="#about" className="btn primary">About Me</a>
              <a href="#contact" className="btn outline">Contact Me</a>
            </div>
          </motion.div>

          {/* RIGHT CARD */}
          <motion.div
            className="right"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <div className="card">
              <h3>MBA</h3>
              <p className="year">Class of 2025</p>
              <p className="focus">Strategy • Management • Growth</p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* CSS IN SAME FILE */}
      <style jsx>{`
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          background: linear-gradient(135deg, #020617, #020617, #000);
          color: #fff;
          padding: 40px 20px;
        }

        .container {
          max-width: 1200px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }

        .tag {
          color: #a78bfa;
          letter-spacing: 3px;
          font-size: 13px;
          text-transform: uppercase;
          margin-bottom: 16px;
        }

        h1 {
          font-size: 52px;
          font-weight: 800;
          line-height: 1.2;
        }

        h1 span {
          background: linear-gradient(90deg, #a78bfa, #60a5fa);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        h2 {
          margin-top: 16px;
          font-size: 22px;
          font-weight: 500;
          color: #d1d5db;
        }

        .desc {
          margin-top: 24px;
          font-size: 16px;
          line-height: 1.7;
          color: #9ca3af;
          max-width: 520px;
        }

        .buttons {
          margin-top: 40px;
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }

        .btn {
          padding: 14px 28px;
          border-radius: 12px;
          font-weight: 500;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .primary {
          background: linear-gradient(90deg, #a78bfa, #60a5fa);
          color: white;
        }

        .primary:hover {
          transform: scale(1.05);
        }

        .outline {
          border: 1px solid rgba(255, 255, 255, 0.3);
          color: white;
        }

        .outline:hover {
          border-color: white;
        }

        .right {
          display: flex;
          justify-content: center;
        }

        .card {
          width: 360px;
          height: 420px;
          border-radius: 24px;
          background: linear-gradient(
            135deg,
            rgba(167, 139, 250, 0.15),
            rgba(96, 165, 250, 0.15)
          );
          border: 1px solid rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          box-shadow: 0 30px 80px rgba(0, 0, 0, 0.6);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
        }

        .card h3 {
          font-size: 64px;
          font-weight: 800;
        }

        .year {
          margin-top: 10px;
          color: #d1d5db;
        }

        .focus {
          margin-top: 8px;
          font-size: 14px;
          color: #9ca3af;
        }

        @media (max-width: 900px) {
          .container {
            grid-template-columns: 1fr;
            text-align: center;
          }

          .right {
            display: none;
          }

          h1 {
            font-size: 40px;
          }
        }
      `}</style>
    </>
  );
}
