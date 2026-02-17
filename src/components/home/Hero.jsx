import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import "./Hero.css";

const images = [
     "https://media.istockphoto.com/id/486359557/photo/office-room-interior.jpg?s=2048x2048&w=is&k=20&c=uQ9deXtIpLNn47gFq7lbJMTObj25YXbe40wg02Aykd8=",
    "https://media.istockphoto.com/id/1450207406/vector/abstract-architectural-modern-urban-line-drawing.jpg?s=2048x2048&w=is&k=20&c=_K7lHju3NsLkCqqaloN6FUrNFl7pBmkOxcgq--TkIvo=",
     "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d",
     "https://media.istockphoto.com/id/1068743142/photo/group-of-business-people-discussing-real-estate-project-double-exposure.jpg?s=612x612&w=0&k=20&c=6anH6I8NFQ9OLpZhEnOKcDXFtiATmuR5lVf7tF9AQvo=",
     "https://media.istockphoto.com/id/1302785721/photo/multiple-image-of-construction-engineer-and-industry.jpg?s=2048x2048&w=is&k=20&c=gFvtdteXwlrhufJsquGOY073QcXW_qf84ayiw855r1Y=",
     
];

const Hero = () => {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 5000); // Change image every 5 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero-arch">
      {/* BACKGROUND IMAGE TRANSITION */}
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }} // Smooth 1.5s fade
          className="hero-slider"
          style={{ backgroundImage: `url(${images[index]})` }}
        />
      </AnimatePresence>

      <div className="hero-overlay">
        <div className="hero-content">
          <motion.h1
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            Building the Future
            <br />
            <span className="text-warning">with Skilled Professionals</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            Connect with contractors, builders, architects and labour
            professionals for your next project.
          </motion.p>

          <button
            className="btn btn-warning mt-3 custom-hero-btn"
            onClick={() => navigate("/services")}
          >
            Explore Services
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
