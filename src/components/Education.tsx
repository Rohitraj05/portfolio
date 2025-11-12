 import { motion } from "framer-motion";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";

import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { textVariant } from "../utils/motion";

// Education Data
export const EDUCATION = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "Lovely Professional University, Punjab",
    date: "2025 - 2027 (Pursuing)",
    iconBg: "#4b0082",
    points: [
      "Currently pursuing MCA with focus on Full Stack Development, DSA, and Data Science.",
      "Working on advanced web projects using React.js, Node.js, and MongoDB.",
    ],
  },
  {
    degree: "Bachelor of Science in Information Technology (B.Sc IT)",
    school: "CIMAGE College, Patna",
    date: "2022 - 2025",
    iconBg: "#6a0dad",
    points: [
      "Learned programming languages like C, C++, and Core Java.",
      "Built academic projects focusing on database and web development.",
    ],
  },
  {
    degree: "Intermediate (Science Stream)",
    school: "M.P.S. Science College, Muzaffarpur",
    date: "2020 - 2022",
    iconBg: "#8a2be2",
    points: [
      "Completed senior secondary education with subjects Physics, Chemistry, and Mathematics.",
      "Developed early interest in technology and software development.",
    ],
  },
];

// Education Card Component
const EducationCard = ({ edu }) => (
  <VerticalTimelineElement
    contentStyle={{ background: "#1d1836", color: "#fff" }}
    contentArrowStyle={{ borderRight: "7px solid #232631" }}
    date={edu.date}
    iconStyle={{ background: edu.iconBg }}
    icon={
      <div className="flex justify-center items-center w-full h-full text-3xl">
        🎓
      </div>
    }
  >
    <div>
      <h3 className="text-white text-[22px] font-bold">{edu.degree}</h3>
      <p className="text-secondary text-[16px] font-semibold">{edu.school}</p>
    </div>
    <ul className="mt-4 list-disc ml-5 space-y-2">
      {edu.points.map((point, index) => (
        <li
          key={`edu-point-${index}`}
          className="text-white-100 text-[14px] pl-1 tracking-wider"
        >
          {point}
        </li>
      ))}
    </ul>
  </VerticalTimelineElement>
);

// Education Section
export const Education = () => {
  return (
    <SectionWrapper idName="education">
      <>
        {/* Title */}
        <motion.div variants={textVariant()} className="text-center">
          <p className={styles.sectionSubText}>My Academic Background</p>
          <h2 className={styles.sectionHeadText}>Education.</h2>
        </motion.div>

        {/* Timeline */}
        <div className="mt-10 flex flex-col">
          <VerticalTimeline>
            {EDUCATION.map((edu, i) => (
              <EducationCard key={i} edu={edu} />
            ))}
          </VerticalTimeline>
        </div>
      </>
    </SectionWrapper>
  );
};
