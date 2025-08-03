import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

import Header from "./components/Header";
import Footer from "./components/Footer";

import MainPage from "./pages/MainPage";
import ResumePage from "./pages/ResumePage";
import MessageMe from "./pages/MessageMe";

const App = () => {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/resume" element={<ResumePage />} />
        <Route path="/message-me" element={<MessageMe />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
