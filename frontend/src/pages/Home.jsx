import React from "react";
import Hero from "../components/Hero";
import Introduction from "../components/Introduction";
import HowItWorks from "../components/HowItWorks";
import Footer from "../components/Footer";

const Home = ({ setLogin }) => {
  return (
    <div>
      <Hero setLogin={setLogin} />
      <Introduction />
      <HowItWorks />
      <Footer />
    </div>
  );
};

export default Home;
