import React from "react";
import resume1 from "../assets/resume1.png";
import resume2 from "../assets/resume2.png";
import resume3 from "../assets/resume3.png";
import "../style/ResumePage.css";

const ResumePage = () => {
  return (
    <div className="resume-container">
      <h1>My CV</h1>
      <div className="cv-img">
        <img src={resume1} alt="my-cv" />
        <img src={resume2} alt="my-cv" />
        <img src={resume3} alt="my-cv" />
      </div>
    </div>
  );
};

export default ResumePage;
