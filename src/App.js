// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Contact from "./components/Contact";
import About from "./components/About";

// 🔹 Dummy pages (replace later with real ones)
const Home = () => <div style={{ paddingTop: "120px" }}><h1>Home Page</h1></div>;
const Services = () => <div style={{ paddingTop: "120px" }}><h1>Services</h1></div>;
const Blog = () => <div style={{ paddingTop: "120px" }}><h1>Blog</h1></div>;
const GetStarted = () => <div style={{ paddingTop: "120px" }}><h1>Get Started</h1></div>;

const App = () => {
  return (
    <Router>
      {/* Navbar always visible */}
      <Nav />

      {/* Page Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/get-started" element={<GetStarted />} />
      </Routes>

      {/* Footer always visible */}
      <Footer />
    </Router>
  );
};

export default App;
