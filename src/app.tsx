import React, { useState, Suspense } from "react";
import { BrowserRouter } from "react-router-dom";
import { ProgressBar } from "./components/ProgressBar";
import { PageLoader } from "./components/PageLoader";

// Eager load critical components
import { Hero, Navbar, StarsCanvas } from "./components";
import Banner from "./components/banner";
import Footer from "./components/footer";

// Lazy load non-critical components
const About = React.lazy(() => import("./components").then(module => ({ default: module.About })));
const Skills = React.lazy(() => import("./components/Skills").then(module => ({ default: module.Skills })));
const Tech = React.lazy(() => import("./components").then(module => ({ default: module.Tech })));
const Works = React.lazy(() => import("./components").then(module => ({ default: module.Works })));
const Education = React.lazy(() => import("./components/Education").then(module => ({ default: module.Education })));
const Certificates = React.lazy(() => import("./components/Certificates").then(module => ({ default: module.Certificates })));
const Achievements = React.lazy(() => import("./components").then(module => ({ default: module.Achievements })));
const CodingProfiles = React.lazy(() => import("./components").then(module => ({ default: module.CodingProfiles })));
const Contact = React.lazy(() => import("./components").then(module => ({ default: module.Contact })));



const App = () => {
  const [hide, setHide] = useState(true);

  return (
    <BrowserRouter>
      <ProgressBar />
      <Banner hide={hide} setHide={setHide} />
      <div className="relative z-0 bg-gray-50 dark:bg-primary overflow-x-hidden scroll-smooth transition-colors duration-300">
        <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
          <Navbar />
          <Hero />
        </div>
        
        <Suspense fallback={<PageLoader />}>
          <About />
          <Achievements />
          <Skills />
          <Tech />
          <Works />
          <CodingProfiles />
          <Education />
          <Certificates />
        </Suspense>

        {/* Contact */}
        <div className="relative z-0 mt-12">
          <Suspense fallback={<PageLoader />}>
            <Contact />
          </Suspense>
          <StarsCanvas />
        </div>
        
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
