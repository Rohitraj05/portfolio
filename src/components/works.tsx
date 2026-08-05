import { useState } from "react";
import { Tilt } from "react-tilt";
import { motion, AnimatePresence } from "framer-motion";

import { github, preview } from "../assets";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { cn } from "../utils/lib";
import { fadeIn, textVariant } from "../utils/motion";

import Myportfolio from "../assets/Myportfolio.png";
import BookStore from "../assets/BookStore.png";
import ecommerce from "../assets/ecommerce.png";
import foody from "../assets/foody.png"
import traslate from "../assets/translate.png"

const MY_PROJECTS = [
  {
    name: "Portfolio Website",
    category: "Web",
    description: "A personal 3D portfolio built with React, Three.js, and Tailwind CSS to showcase my skills, education, and projects with smooth animations and responsiveness.",
    tags: [
      { name: "React", color: "text-cyan-400" },
      { name: "Three.js", color: "text-green-400" },
      { name: "Tailwind", color: "text-blue-400" },
    ],
    features: ["Interactive 3D Elements", "Fully Responsive UI", "Framer Motion Animations", "SEO Optimized"],
    challenges: "Integrating Three.js with React optimally without performance drops on mobile devices.",
    learnings: "Mastered React Three Fiber and advanced Framer Motion techniques.",
    image: Myportfolio,
    source_code_link: "https://github.com/rohitraj03/portfolio",
    live_site_link: "https://rohit-portfolio.netlify.app",
  },
  {
    name: "Foody Website",
    category: "Full Stack",
    description: "A full-stack food delivery app built with the MERN stack that allows users to browse restaurants, add items to cart, and place orders with JWT authentication.",
    tags: [
      { name: "MongoDB", color: "text-green-500" },
      { name: "Express", color: "text-gray-400" },
      { name: "React", color: "text-cyan-400" },
      { name: "Node.js", color: "text-green-400" },
    ],
    features: ["User Authentication (JWT)", "Shopping Cart", "Order Processing", "Responsive Design"],
    challenges: "Handling global state management for the cart and ensuring secure API routes.",
    learnings: "Gained deep understanding of Redux and Express middleware.",
    image: foody,
    source_code_link: "https://github.com/rohitraj03/mern-blog",
    live_site_link: "https://rohit-18.netlify.app",
  },
  {
    name: "Book Store Web",
    category: "Web",
    description: "An online bookstore built with React and Firebase, where users can browse, search, and order books through a clean and responsive interface.",
    tags: [
      { name: "React", color: "text-cyan-400" },
      { name: "Firebase", color: "text-orange-400" },
      { name: "Tailwind", color: "text-blue-400" },
    ],
    features: ["Real-time Database", "Search & Filter", "Firebase Auth", "Sleek UI"],
    challenges: "Optimizing database reads and writing complex queries in Firestore.",
    learnings: "Firebase security rules and real-time listeners.",
    image: BookStore,
    source_code_link: "https://github.com/Rohitraj05/bookStoreApp",
    live_site_link: "https://bookrohit.netlify.app",
  },
  {
    name: "Google Translate (Flutter)",
    category: "Mobile",
    description: "A Flutter-based mobile application that mimics Google Translate, offering instant translations between multiple languages using the Google Translate API.",
    tags: [
      { name: "Flutter", color: "text-blue-400" },
      { name: "Dart", color: "text-cyan-400" },
      { name: "API Integration", color: "text-green-400" },
    ],
    features: ["Multi-language Support", "Instant Translation", "Sleek Mobile UI", "API Integration"],
    challenges: "Managing asynchronous states in Flutter and parsing complex JSON responses.",
    learnings: "State management in Flutter and REST API handling.",
    image: traslate,
    source_code_link: "https://github.com/Rohitraj05/Flutter_Google-Translate",
    live_site_link: "",
  },
  {
    name: "E-Commerce App",
    category: "Full Stack",
    description: "A modern full-stack e-commerce web app built using the MERN stack. Includes product management, authentication, and shopping cart functionality.",
    tags: [
      { name: "MongoDB", color: "text-green-500" },
      { name: "Express", color: "text-gray-400" },
      { name: "React", color: "text-cyan-400" },
      { name: "Node.js", color: "text-green-400" },
    ],
    features: ["Product Management", "Payment Gateway Integration", "Admin Dashboard", "User Profiles"],
    challenges: "Implementing secure payment flows and structuring the database for scalability.",
    learnings: "Advanced MongoDB aggregation and Stripe integration.",
    image: ecommerce,
    source_code_link: "https://github.com/Rohitraj05/e_commerce",
    live_site_link: "",
  },
];

const CATEGORIES = ["All", "Web", "Full Stack", "Mobile"];

const ProjectModal = ({ project, onClose }: { project: any; onClose: () => void }) => {
  if (!project) return null;
  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={onClose}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-[#100d25] border border-cyan-400/20 rounded-2xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto modal-scrollbar shadow-premium"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-white">{project.name}</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl font-bold">&times;</button>
          </div>
          
          <img src={project.image} alt={project.name} className="w-full h-[300px] md:h-[400px] object-cover rounded-xl mb-6 shadow-lg" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-cyan-400 mb-2">Overview</h3>
              <p className="text-secondary mb-6">{project.description}</p>
              
              <h3 className="text-xl font-semibold text-purple-400 mb-2">Tech Stack</h3>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag: any, i: number) => (
                  <span key={i} className={cn(tag.color, "bg-white/5 px-3 py-1 rounded-full text-sm border border-white/10")}>
                    {tag.name}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-cyan-400 mb-2">Key Features</h3>
              <ul className="list-disc list-inside text-secondary mb-6">
                {project.features.map((f: string, i: number) => <li key={i}>{f}</li>)}
              </ul>
              
              <h3 className="text-xl font-semibold text-purple-400 mb-2">Challenges & Learnings</h3>
              <p className="text-secondary mb-2"><strong className="text-white">Challenges:</strong> {project.challenges}</p>
              <p className="text-secondary mb-6"><strong className="text-white">Learnings:</strong> {project.learnings}</p>
              
              <div className="flex gap-4 mt-6">
                {project.source_code_link && (
                  <a href={project.source_code_link} target="_blank" rel="noreferrer" className="flex-1 bg-white/10 hover:bg-white/20 text-white py-3 rounded-xl flex items-center justify-center gap-2 transition border border-white/10">
                    <img src={github} alt="GitHub" className="w-6 h-6 object-contain filter invert" /> GitHub
                  </a>
                )}
                {project.live_site_link && (
                  <a href={project.live_site_link} target="_blank" rel="noreferrer" className="flex-1 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white py-3 rounded-xl flex items-center justify-center gap-2 transition shadow-premium">
                    <img src={preview} alt="Live" className="w-6 h-6 object-contain" /> Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

const ProjectCard = ({ project, index, onSelect }: { project: any, index: number, onSelect: (p: any) => void }) => (
  <motion.div variants={fadeIn("up", "spring", index * 0.2, 0.75)} layout>
    <Tilt
      options={{ max: 15, scale: 1.02, speed: 450 }}
      className="glassmorphism-card p-5 rounded-2xl w-full border border-cyan-400/20 hover:border-cyan-400/60 shadow-premium group h-full flex flex-col"
    >
      <div className="relative w-full h-[220px] overflow-hidden rounded-2xl mb-5">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4 gap-4">
           {project.source_code_link && (
            <a href={project.source_code_link} target="_blank" rel="noreferrer" className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex justify-center items-center hover:bg-white/40 transition border border-white/30">
              <img src={github} alt="GitHub" className="w-6 h-6 object-contain" />
            </a>
          )}
          {project.live_site_link && (
            <a href={project.live_site_link} target="_blank" rel="noreferrer" className="w-10 h-10 bg-cyan-500/80 backdrop-blur-sm rounded-full flex justify-center items-center hover:bg-cyan-400 transition border border-cyan-300/30">
              <img src={preview} alt="Live" className="w-5 h-5 object-contain filter invert" />
            </a>
          )}
        </div>
      </div>

      <div className="flex-grow">
        <h3 className="text-white font-bold text-[22px] group-hover:text-cyan-400 transition-colors">{project.name}</h3>
        <p className="mt-2 text-secondary text-[14px] leading-[22px] line-clamp-3">
          {project.description}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 mb-4">
        {project.tags.map((tag: any, i: number) => (
          <span key={i} className={cn(tag.color, "text-[12px] bg-white/5 px-2 py-1 rounded-md border border-white/5")}>
            #{tag.name}
          </span>
        ))}
      </div>
      
      <button 
        onClick={() => onSelect(project)}
        className="w-full py-2.5 rounded-lg border border-cyan-400/50 text-cyan-400 hover:bg-cyan-400/10 transition mt-auto font-medium"
      >
        View Details
      </button>
    </Tilt>
  </motion.div>
);

export const Works = () => {
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const filteredProjects = MY_PROJECTS.filter((p) => filter === "All" ? true : p.category === filter);

  return (
    <SectionWrapper idName="projects">
      <>
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>My Work</p>
          <h2 className={styles.sectionHeadText}>
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Projects.</span>
          </h2>
        </motion.div>

        <div className="w-full flex">
          <motion.p
            variants={fadeIn("up", "spring", 0.1, 1)}
            className="mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]"
          >
            Here are some of my best projects that reflect my skills in full-stack
            development, mobile apps, UI design, and problem-solving. Each project is briefly described with links to code repositories and live demos.
          </motion.p>
        </div>
        
        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mt-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={cn(
                "px-6 py-2 rounded-full font-medium transition-all duration-300",
                filter === cat 
                  ? "bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-premium scale-105" 
                  : "glassmorphism text-secondary hover:text-white hover:scale-105 border border-white/10"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <motion.div layout className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project, i) => (
              <ProjectCard key={project.name} index={i} project={project} onSelect={setSelectedProject} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Modal */}
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </>
    </SectionWrapper>
  );
};
