import React from "react";
import { useNavigate } from "react-router-dom";
import "../style/Footer.css";

const Footer = () => {
  const navigate = useNavigate();

  return (
    <div>
      <footer className="footer" id="footer">
        <div className="footer-top">
          <div className="footer-col">
            <div className="footer-header">
              <span className="footer-number">03</span>
              <h2>
                Get In <strong>Touch.</strong>
              </h2>
            </div>
          </div>

          <div className="footer-col intro">
            <p>
              MERN stack developer with hands-on experience in building
              full-stack web applications.
              <br />
              Skilled in creating responsive interfaces and scalable frontend
              systems.
              <br />
              Passionate about clean code, performance, and real-world problem
              solving.
              <br />
              Experienced in deploying applications using Netlify and Render.
            </p>
          </div>

          <div className="footer-col">
            <h3>Connect Me</h3>
            <ul>
              <li>
                <a
                  href="https://github.com/Rashmi-Gangwar"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/rashmi-gangwar-98569a280/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="mailto:rashmigangwar3009@gmail.com">E-Mail</a>
              </li>
              <li>
                <a
                  href="https://wa.me/918218187190"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Contact Me</h3>
            <p>rashmigangwar3009@gmail.com</p>
            <p>+91 821 818 7190</p>
          </div>
        </div>

        <div className="footer-buttons">
          <button className="btn-primary" onClick={() => navigate("./message-me")}>Message Me</button>
          <button className="btn-outline" onClick={() => navigate("./resume")}>
            Get My CV
          </button>
        </div>

        <div className="footer-bottom">
          <div className="socials">
            <a href="https://github.com/Rashmi-Gangwar">
              <i className="fa-brands fa-github"></i>
            </a>
            <a href="https://www.linkedin.com/in/rashmi-gangwar-98569a280/" target="_blank">
              <i className="fa-brands fa-linkedin"></i>
            </a>
            <a href="mailto:rashmigangwar3009@gmail.com">
              <i className="fa-solid fa-envelope"></i>
            </a>
            <a href="https://wa.me/918218187190">
              <i className="fa-brands fa-whatsapp"></i>
            </a>
          </div>
          <p>
            &copy; Copyright Portfolio 2025 | Design by <strong>Rashmi</strong>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
