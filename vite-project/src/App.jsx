import { memo } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import ProtFolio from "./components/ProtFolio";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div>
      <Navbar />
      <Home />
      <About />
      <ProtFolio />
      <Experience />
      <Contact />
      <Footer />
    </div>
  );
};

export default memo(App);
