import { useState } from "react";
import { Tilt } from "react-tilt";
import { motion, AnimatePresence } from "framer-motion";

import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";

import certificate1 from "../assets/Caertificate1.png";
import certificate2 from "../assets/caerificate2.png";
import certificate3 from "../assets/certificate3.jpeg";

export const CERTIFICATES = [
  {
    title: "Artificial Intelligence Workshop",
    org: "Play2Unite & Qubicsquare Technologies",
    date: "September 2025",
    credentialId: "BS2025-AI-001",
    description:
      "Hands-on AI learning covering generative AI, deep learning models, and practical integrations at Build Storm 2025 held at Lovely Professional University.",
    image: certificate1,
    verify_link: "https://drive.google.com/drive/u/0/folders/1SwYk6FhKngu5vyYkHtIJkVSqsa9kt3Rm",
  },
  {
    title: "Web Development Workshop",
    org: "Play2Unite & Qubicsquare Technologies",
    date: "September 2025",
    credentialId: "BS2025-WD-002",
    description:
      "Intensive web development bootcamp covering React, responsive design, and collaborative workflows at Build Storm 2025.",
    image: certificate2,
    verify_link: "https://drive.google.com/drive/u/0/folders/1SwYk6FhKngu5vyYkHtIJkVSqsa9kt3Rm",
  },
  {
    title: "HackManthan 2025",
    org: "LPU × GeeksforGeeks × EventEye",
    date: "2025",
    credentialId: "HM2025-PART-003",
    description:
      "Participated in a 24-hour hackathon building innovative tech solutions to solve real-world problems.",
    image: certificate3,
    verify_link: "https://drive.google.com/drive/u/0/folders/1SwYk6FhKngu5vyYkHtIJkVSqsa9kt3Rm",
  },
];

const PreviewModal = ({ cert, onClose }: { cert: typeof CERTIFICATES[0]; onClose: () => void }) => (
  <AnimatePresence>
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={onClose}>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-[#100d25] border border-cyan-400/20 rounded-2xl p-6 w-full max-w-3xl shadow-premium"
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-white font-bold text-xl">{cert.title}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl font-bold transition-colors">&times;</button>
        </div>
        <img src={cert.image} alt={cert.title} className="w-full rounded-xl object-contain max-h-[60vh]" />
        <div className="flex gap-4 mt-4">
          <div className="flex-1">
            <p className="text-purple-400 font-semibold">{cert.org}</p>
            <p className="text-gray-400 text-sm mt-1">Issued: {cert.date} · ID: {cert.credentialId}</p>
          </div>
          <a href={cert.verify_link} target="_blank" rel="noreferrer"
            className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-5 py-2.5 rounded-xl font-medium hover:scale-105 transition-transform self-end"
          >
            Verify ↗
          </a>
        </div>
      </motion.div>
    </div>
  </AnimatePresence>
);

const CertificateCard = ({ index, cert, onPreview }: { index: number; cert: typeof CERTIFICATES[0]; onPreview: (c: typeof CERTIFICATES[0]) => void }) => (
  <motion.div variants={fadeIn("up", "spring", index * 0.2, 0.75)} className="h-full">
    <Tilt
      options={{ max: 15, scale: 1.02, speed: 400 }}
      className="glassmorphism-card p-5 rounded-2xl h-full flex flex-col border border-gray-200 dark:border-cyan-400/20 hover:border-cyan-400/60 dark:hover:border-cyan-400/60 transition-all duration-300 shadow-premium hover:shadow-cyan-500/20 group"
    >
      {/* Certificate Image */}
      <div className="relative w-full h-[220px] overflow-hidden rounded-xl mb-5 cursor-pointer" onClick={() => onPreview(cert)}>
        <img
          src={cert.image}
          alt={cert.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
          <span className="text-white font-semibold opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 px-3 py-1.5 rounded-lg text-sm backdrop-blur-sm">
            🔍 Preview
          </span>
        </div>
        <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-cyan-400 border border-cyan-400/30">
          {cert.date}
        </div>
      </div>

      <div className="flex-grow flex flex-col">
        <h3 className="text-gray-900 dark:text-white font-bold text-lg group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors leading-tight mb-1">
          {cert.title}
        </h3>
        <p className="text-purple-600 dark:text-purple-400 text-sm font-semibold mb-2">{cert.org}</p>
        <p className="text-gray-500 dark:text-secondary text-sm leading-relaxed mb-4 flex-grow line-clamp-3">{cert.description}</p>

        {/* Credential ID */}
        <div className="mt-auto pt-4 border-t border-gray-200 dark:border-white/10 flex items-center justify-between">
          <div>
            <p className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Credential ID</p>
            <p className="text-xs text-gray-600 dark:text-gray-300 font-mono">{cert.credentialId}</p>
          </div>
          <a
            href={cert.verify_link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-cyan-600 dark:text-cyan-400 border border-cyan-500/50 dark:border-cyan-400/50 px-3 py-1.5 rounded-lg hover:bg-cyan-50 dark:hover:bg-cyan-400/10 transition-all"
          >
            Verify ↗
          </a>
        </div>
      </div>
    </Tilt>
  </motion.div>
);

export const Certificates = () => {
  const [previewCert, setPreviewCert] = useState<typeof CERTIFICATES[0] | null>(null);

  return (
    <SectionWrapper idName="certificates">
      <>
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>Milestones</p>
          <h2 className={styles.sectionHeadText}>
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Certificates.</span>
          </h2>
        </motion.div>

        <div className="w-full flex">
          <motion.p
            variants={fadeIn("up", "spring", 0.1, 1)}
            className="mt-4 text-gray-500 dark:text-secondary text-[17px] max-w-3xl leading-[30px]"
          >
            Here are some of the professional certifications I've earned — each representing a key milestone in my journey as a developer and innovator.
          </motion.p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {CERTIFICATES.map((cert, i) => (
            <CertificateCard key={cert.credentialId} index={i} cert={cert} onPreview={setPreviewCert} />
          ))}
        </div>

        {previewCert && <PreviewModal cert={previewCert} onClose={() => setPreviewCert(null)} />}
      </>
    </SectionWrapper>
  );
};
