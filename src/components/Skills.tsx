 import { motion } from "framer-motion";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { textVariant } from "../utils/motion";

export const Skills = () => {
  const skillTree = [
    {
      category: "Programming Languages",
      skills: ["C", "C++", "Core Java"],
    },
    {
      category: "Frontend Development",
      skills: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS"],
    },
    {
      category: "Backend Development",
      skills: ["Node.js", "Express.js", "MongoDB"],
    },
    {
      category: "Tools & Others",
      skills: ["Git & GitHub", "Excel"],
    },
  ];

  return (
    <SectionWrapper idName="skills">
      <>
        {/* Title */}
        <motion.div
          variants={textVariant()}
          className="text-center"
        >
          <p className={styles.sectionSubText}>My Technical Strengths</p>
          <h2 className={styles.sectionHeadText}>Skills</h2>
        </motion.div>

        {/* Tree Structure */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mt-12 flex justify-center"
        >
          <div className="space-y-10 w-full sm:w-[70%] md:w-[60%] lg:w-[50%]">
            {skillTree.map((branch, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.2, duration: 0.8 }}
                className="relative border-l-2 border-cyan-400 pl-6 ml-4"
              >
                {/* Category */}
                <h3 className="text-cyan-400 text-xl font-bold mb-3 relative">
                  {branch.category}
                  <span className="absolute -left-4 top-1 w-3 h-3 bg-cyan-400 rounded-full"></span>
                </h3>

                {/* Child Skills */}
                <ul className="space-y-2">
                  {branch.skills.map((skill, j) => (
                    <motion.li
                      key={j}
                      whileHover={{ x: 5, scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 200 }}
                      className="text-white text-[16px] pl-3 relative before:content-['▸'] before:absolute before:-left-3 before:text-cyan-300"
                    >
                      {skill}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </>
    </SectionWrapper>
  );
};
