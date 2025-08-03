import React, { useState } from "react";
import "../style/MessageMe.css";
import axios from "axios";

const MessageMe = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

   const [popup, setPopup] = useState({ show: false, message: "", type: "" });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/message", formData);
      setPopup({ show: true, message: "Message sent successfully!", type: "success" });
      // alert("Message sent successfully!");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      setPopup({ show: true, message: "Failed to send message. Try again later.", type: "error" });
      // alert("Failed to send message.");
    }
  };

  const closePopup = () => setPopup({ show: false, message: "", type: "" });

  return (
    <div className="message-container">
      <h2>Contact Me</h2>
      <form className="message-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          required
          value={formData.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          required
          value={formData.email}
          onChange={handleChange}
        />
        <textarea
          name="message"
          rows="6"
          placeholder="Your Message"
          required
          value={formData.message}
          onChange={handleChange}
        />
        <button type="submit">Send Message</button>
      </form>

      {/* Popup Message */}
      {popup.show && (
        <div className={`popup ${popup.type}`}>
          <p>{popup.message}</p>
          <button onClick={closePopup}>×</button>
        </div>
      )}
    </div>
  );
};

export default MessageMe;
