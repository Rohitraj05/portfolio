import { useState } from "react";
import { BrowserRouter } from "react-router-dom";
import {
  About,
  Contact,
  
  
  
  Hero,
  Navbar,
  Tech,
  Works,
  StarsCanvas,
  
 
} from "./components";
import Banner from "./components/banner";
import Footer from "./components/footer";
import { Skills } from "./components/Skills";
import { Education } from "./components/Education";
import { Certificates } from "./components/Certificates";
 
 

// App
const App = () => {
  const [hide, setHide] = useState(true);

  return (
    <BrowserRouter>
      <Banner hide={hide} setHide={setHide} />
      <div className="relative z-0 bg-primary">
        <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
          <Navbar hide={hide} />
          <Hero />
        </div>
        <About />
         <Skills/>
       
        <Tech />
        <Works />
      
         
          <Education/>

          <Certificates/>
        {/* Contact */}
        <div className="relative z-0">
          <Contact />
          <StarsCanvas />
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
