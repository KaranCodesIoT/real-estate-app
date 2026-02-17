import Hero from "../components/home/Hero";
import Stats from "../components/home/Stats";
import ServicesGrid from "../components/home/ServicesGrid";
import HowItWorks from "../components/home/HowItWorks";
import FeaturedProfessionals from "../components/home/FeaturedProfessionals";
import CTA from "../components/home/CTA";
import Footer from "../components/common/Footer";
import ProjectsShowcase from "../components/home/ProjectsShowcase";
import "./home.css";


const Home = () => {
  return (
    <>
      <Hero />
      <Stats />
      <ServicesGrid />
      <ProjectsShowcase />

      <HowItWorks />
      <FeaturedProfessionals />
      <CTA />
      <Footer />
    </>
  );
};

export default Home;
