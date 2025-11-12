 import { Tilt } from "react-tilt";
import { motion } from "framer-motion";

import { github, preview } from "../assets";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { cn } from "../utils/lib";
import { fadeIn, textVariant } from "../utils/motion";

// 🖼️ Import your project images
import Myportfolio from "../assets/Myportfolio.png";
 
import BookStore from "../assets/bookstore.png";
 
import ecommerce from "../assets/ecommerce.png";

import foody from "../assets/foody .png"
import traslate from "../assets/translate.png"

// ✅ Project Data
const MY_PROJECTS = [
  {
    name: "Portfolio Website",
    description:
      "A personal 3D portfolio built with React, Three.js, and Tailwind CSS to showcase my skills, education, and projects with smooth animations and responsiveness.",
    tags: [
      { name: "React", color: "text-cyan-400" },
      { name: "Three.js", color: "text-green-400" },
      { name: "Tailwind", color: "text-blue-400" },
    ],
    image: Myportfolio,
    source_code_link: "https://github.com/rohitraj03/portfolio",
    live_site_link: "https://rohit-portfolio.netlify.app",
  },
  {
    name: "Foody Website",
    description:
      "A full-stack food delivery app built with the MERN stack that allows users to browse restaurants, add items to cart, and place orders with JWT authentication.",
    tags: [
      { name: "MongoDB", color: "text-green-500" },
      { name: "Express", color: "text-gray-400" },
      { name: "React", color: "text-cyan-400" },
      { name: "Node.js", color: "text-green-400" },
    ],
    image: foody,
    source_code_link: "https://github.com/rohitraj03/mern-blog",
    live_site_link: "https://rohit-18.netlify.app",
  },
  {
    name: "Book Store Web",
    description:
      "An online bookstore built with React and Firebase, where users can browse, search, and order books through a clean and responsive interface.",
    tags: [
      { name: "React", color: "text-cyan-400" },
      { name: "Firebase", color: "text-orange-400" },
      { name: "Tailwind", color: "text-blue-400" },
    ],
    image: BookStore,
    source_code_link: "https://github.com/Rohitraj05/bookStoreApp",
    live_site_link: "https://bookrohit.netlify.app",
  },
  {
    name: "Google Translate (Flutter)",
    description:
      "A Flutter-based mobile application that mimics Google Translate, offering instant translations between multiple languages using the Google Translate API.",
    tags: [
      { name: "Flutter", color: "text-blue-400" },
      { name: "Dart", color: "text-cyan-400" },
      { name: "API Integration", color: "text-green-400" },
    ],
    image: traslate,
    source_code_link: "https://github.com/Rohitraj05/Flutter_Google-Translate",
    live_site_link: "",
  },
  {
    name: "E-Commerce App",
    description:
      "A modern full-stack e-commerce web app built using the MERN stack. Includes product management, authentication, and shopping cart functionality.",
    tags: [
      { name: "MongoDB", color: "text-green-500" },
      { name: "Express", color: "text-gray-400" },
      { name: "React", color: "text-cyan-400" },
      { name: "Node.js", color: "text-green-400" },
    ],
    image: ecommerce,
    source_code_link: "https://github.com/Rohitraj05/e_commerce",
    live_site_link: "",
  },
];

// ✅ Single Project Card
const ProjectCard = ({
  index,
  name,
  description,
  tags,
  image,
  source_code_link,
  live_site_link,
}: any) => (
  <motion.div variants={fadeIn("up", "spring", index * 0.3, 0.75)}>
    <Tilt
      options={{ max: 45, scale: 1.05, speed: 450 }}
      className="bg-[#1d1836] p-5 rounded-2xl sm:w-[320px] w-full shadow-lg hover:shadow-cyan-500/20 transition-all duration-300"
    >
      {/* Project Image */}
      <div className="relative w-full h-[220px]">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover rounded-2xl"
        />

        {/* Icons */}
        <div className="absolute inset-0 flex justify-end m-3 gap-2">
          {live_site_link && (
            <div
              onClick={() => window.open(live_site_link, "_blank")}
              className="black-gradient w-10 h-10 rounded-full flex justify-center items-center cursor-pointer hover:scale-110 transition"
            >
              <img
                src={preview}
                alt="Live Site"
                title="Live Site"
                className="w-2/3 h-2/3 object-contain"
              />
            </div>
          )}

          <div
            onClick={() => window.open(source_code_link, "_blank")}
            className="black-gradient w-10 h-10 rounded-full flex justify-center items-center cursor-pointer hover:scale-110 transition"
          >
            <img
              src={github}
              alt="GitHub"
              title="GitHub"
              className="w-1/2 h-1/2 object-contain"
            />
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="mt-5">
        <h3 className="text-white font-bold text-[20px]">{name}</h3>
        <p className="mt-2 text-secondary text-[14px] leading-[22px]">
          {description}
        </p>
      </div>

      {/* Tags */}
      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag: any, i: number) => (
          <p key={i} className={cn(tag.color, "text-[13px]")}>
            #{tag.name}
          </p>
        ))}
      </div>
    </Tilt>
  </motion.div>
);

// ✅ Works Section
export const Works = () => {
  return (
    <SectionWrapper idName="projects">
      <>
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>My Work</p>
          <h2 className={styles.sectionHeadText}>Projects.</h2>
        </motion.div>

        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className="mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]"
        >
          Here are some of my best projects that reflect my skills in full-stack
          development, mobile apps, UI design, and problem-solving.
        </motion.p>

        {/* Project Grid (3 per row) */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 justify-center">
          {MY_PROJECTS.map((project, i) => (
            <ProjectCard key={i} index={i} {...project} />
          ))}
        </div>
      </>
    </SectionWrapper>
  );
};
