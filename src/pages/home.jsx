import React, { useState } from "react";
import { Route, Routes } from "react-router-dom";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Programs from "../components/Programs";
import ProgramModel from "../components/ProgramModel";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";
import Contact from "../components/Contact";

const Home = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleModal = () => {
    setIsModalOpen(!isModalOpen);
  };

  return (
    <>
      <Routes>
        <Route path="/" element={<Page />} />
        <Route path="/info" element={<ProgramModel />} />
      </Routes>
    </>
  );
};

const Page = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Programs />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
};
export default Home;
