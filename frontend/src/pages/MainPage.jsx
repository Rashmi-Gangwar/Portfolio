import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../style/MainPage.css";

import img1 from "../assets/infotech-certificate.jpg";
import img2 from "../assets/unified-mentor-certificate.jpg";
import img3 from "../assets/mongo-certificate.jpg";
import img4 from "../assets/express-certificate.jpg";
import img5 from "../assets/anonic-intern-certificate.jpg";

import career from "../assets/planner-section.jpg";

const testimonials = [
  {
    img: career,
    name: "Frontend Developer",
    company: "Anonic Technologies Pvt.Ltd",
    text: "Completed a 1.5-month Frontend Development internship from 25th Sept to 10th Nov 2023, where I worked on real-world UI projects. Gained hands-on experience in HTML, CSS, and JavaScript, and improved my skills in responsive design, component structuring, and code optimization.",
  },
  {
    img: career,
    name: "Frontend Developer",
    company: "Unified Menter.Pvt.Ltd",
    text: "Completed a two-month Frontend Development internship at Unified Mentor from 15th February to 15th April 2025. Worked on three projects, improving my skills in HTML, CSS, JavaScript, and React, and gaining practical experience in UI/UX design and responsive web development.",
  },
  {
    img: career,
    name: "Web Developer",
    company: "Prodigy InfoTech.Pvt.Ltd",
    text: "Completed a one-month Web Development internship at Prodigy Infotech from 15th February to 15th March. Worked on four projects including a Tic-Tac-Toe Game, Stopwatch, WeatherApp, and Portfolio, enhancing my skills in both frontend and backend web development.",
  },
  {
    img: career,
    name: "MERN Stack Developer",
    company: "YBM Conultant.Pvt.Ltd",
    text: "Currently pursuing a three-month stipend-based Web Development internship from 15th May to 15th August 2025. Working on real-world projects, including designing four websites for a company, while gaining hands-on experience and earning a monthly stipend of ₹5,000.",
  },
];

const stats = [
  {
    number: "4",
    title: "Internships",
    desc: " Hands-on internships that strengthened my web development skills through real-world projects, industry tools, and collaborative experiences across frontend and full-stack roles.",
  },
  {
    number: "14",
    title: "Projects Completed",
    desc: " A collection of responsive websites, games, and UI clones built to sharpen skills, showcase creativity, and solve real-world problems.",
  },
  {
    number: "6",
    title: "Certificate",
    desc: "Certified in technical courses and extracurriculars, showcasing dedication to continuous learning, skill-building, and active participation beyond academics.",
  },
  {
    number: "10",
    title: "Skills",
    desc: "A solid foundation in web development with expertise in HTML, CSS, JavaScript, React, and MERN stack, along with deployment and UI/UX practices.",
  },
];

const MainPage = () => {
  const navigate = useNavigate();

  const [openIndex, setOpenIndex] = useState(null);

  const toggleDropdown = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const renderArrow = (index) => (openIndex === index ? "▲" : "▼");

  return (
    <div>
      {/* Intro Section */}
      <section className="container" id="intro">
        <div className="text-section">
          <span className="hello">HELLO</span>
          <h1>
            I'm Rashmi Gangwar
            <br />
            MERN Stack Developer
            <br />
            Frontend Developer.
          </h1>
          <div className="buttons">
            <button
              className="btn primary"
              onClick={() => {
                document
                  .getElementById("about")
                  .scrollIntoView({ behavior: "smooth" });
              }}
            >
              MORE ABOUT ME
            </button>
            <button
              className="btn secondary"
              onClick={() => {
                document
                  .getElementById("footer")
                  .scrollIntoView({ behavior: "smooth" });
              }}
            >
              GET IN TOUCH
            </button>
            <button
              className="btn cv mobile-only"
              onClick={() => navigate("./resume")}
            >
              GET MY CV
            </button>
          </div>
        </div>

        <div className="image-section">
          <div className="blur-background"></div>
          <div className="cv-button">
            <button className="btn cv" onClick={() => navigate("./resume")}>
              GET MY CV
            </button>
          </div>
          <div className="social-icons">
            <a href="https://github.com/Rashmi-Gangwar">
              <i className="fa-brands fa-github"></i>
            </a>
            <a href="https://www.linkedin.com/in/rashmi-gangwar-98569a280/">
              <i className="fa-brands fa-linkedin-in"></i>
            </a>
            <a href="mailto:rashmigangwar3009@gmail.com">
              <i className="fa-solid fa-envelope"></i>
            </a>
            <a href="https://wa.me/918218187190">
              <i className="fa-brands fa-whatsapp"></i>
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <div className="container">
          <div className="about-header">
            <span className="about-number">01</span>
            <h2>
              About <strong>Me.</strong>
            </h2>
          </div>
          <div className="about-content">
            <p>
              I am <strong>Rashmi Gangwar</strong>, a final-year{" "}
              <strong>B.Tech Computer Science</strong> student at{" "}
              <strong>Quantum University, Roorkee</strong>, currently in my 7th
              semester with a consistent academic performance of{" "}
              <strong>75% CGPA</strong>. I have completed{" "}
              <strong>three internships</strong>, including one{" "}
              <strong>stipend-based role</strong>, which helped me gain
              practical exposure to real-world development environments. I have
              successfully completed <strong>two certified courses</strong> from
              the <strong>Great Learning</strong> platform to strengthen my
              technical foundation. My core technical expertise lies in the{" "}
              <strong>
                MERN stack (MongoDB, Express.js, React.js, Node.js)
              </strong>
              , where I am continuously advancing my skills—especially in
              backend development—to build scalable and production-ready
              applications.
            </p>
            <p>
              Apart from academics, I actively participate in extracurriculars.
              I received a certificate of achievement in the game{" "}
              <strong>Tekken 8</strong> during <strong>Dharohar 2024</strong>,
              our university’s cultural fest. I have developed a variety of
              full-stack projects including{" "}
              <strong>
                website clones, interactive games, and utility applications
              </strong>
              , many of which are fully functional. I am proficient in deploying
              frontend projects using <strong>Netlify</strong> and backend
              services on <strong>Render</strong>, enabling fully hosted
              solutions without needing to run code locally. I am passionate
              about learning, building, and staying updated with emerging
              technologies to become a well-rounded web developer.
            </p>
          </div>

          <div className="about-grid">
            <div className="about-box">
              <h4>| Projects</h4>
              <div className="dropdown">
                <button onClick={() => toggleDropdown(0)}>
                  Responsive Websites{" "}
                  <span className="arrow">{renderArrow(0)}</span>
                </button>
                {openIndex === 0 && (
                  <div className="dropdown-content">
                    <p>Portfolio Website</p>
                    <p>International School Website</p>
                    <p>Hospital Website</p>
                    <p>Nursing Website</p>
                    <p>Addmission portal</p>
                  </div>
                )}
              </div>
              <div className="dropdown">
                <button onClick={() => toggleDropdown(1)}>
                  Games <span className="arrow">{renderArrow(1)}</span>
                </button>
                {openIndex === 1 && (
                  <div className="dropdown-content">
                    <p>Tic Tac Toe Game</p>
                    <p>Rock Paper Scissor Game</p>
                    <p>Basic Calculator</p>
                    <p>Image card Slider</p>
                    <p>Stopwatch Application</p>
                    <p>To-Do-List Application</p>
                  </div>
                )}
              </div>
              <div className="dropdown">
                <button onClick={() => toggleDropdown(2)}>
                  Website Clones <span className="arrow">{renderArrow(2)}</span>
                </button>
                {openIndex === 2 && (
                  <div className="dropdown-content">
                    <p>Netflix Clone</p>
                    <p>Physio-Therapist Clone</p>
                    <p>School Website Clone</p>
                  </div>
                )}
              </div>
            </div>
            <div className="about-box">
              <h4>| Internship</h4>
              <p>
                <strong>1-Stipend-based-internship</strong>
                <br />
                3-paid-internships
              </p>
            </div>
            <div className="about-box">
              <h4>| Skills</h4>
              <p>
                <strong>
                  Mern Stack <br /> Frontend Developer
                </strong>
                <br />
                HTML5, CSS3, JS, React <br />
                Netlify, Render <br />
                Basic of SQL
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Work Section */}
      <section className="works-section" id="achievements">
        <div className="works-header">
          <span className="works-number">02</span>
          <h2>
            My <strong>Achievements</strong>
          </h2>
        </div>
        <div className="works-images">
          <img src={img1} alt="Portrait" className="work-img" />
          <img src={img2} alt="Stool" className="work-img" />
          <img src={img3} alt="Stool" className="work-img" />
          <img src={img4} alt="Stool" className="work-img" />
          <img src={img5} alt="Stool" className="work-img" />
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="testimonial-section" id="internship">
        <h2 className="testimonial-heading">Internship Details</h2>
        <div className="testimonial-container">
          {testimonials.map((item, index) => (
            <div className="testimonial-card" key={index}>
              <div className="testimonial-profile">
                <img src={item.img} alt={item.name} className="profile-img" />
                <div>
                  <p className="profile-name">{item.name}</p>
                  <p className="profile-company">{item.company}</p>
                </div>
              </div>
              <p className="testimonial-text">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section" id="details">
        <div className="stats-container">
          {stats.map((stat, index) => (
            <div className="stat-card" key={index}>
              <h2 className="stat-number">{stat.number}</h2>
              <h3 className="stat-title">{stat.title}</h3>
              <p className="stat-desc">{stat.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default MainPage;
