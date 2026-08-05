import { motion } from "framer-motion";

export const PageLoader = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] w-full">
      <div className="relative flex items-center justify-center">
        <div className="absolute inset-0 border-4 border-cyan-400/20 dark:border-cyan-400/10 rounded-full" />
        <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
        <motion.div 
          className="absolute text-cyan-500 font-bold"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          R
        </motion.div>
      </div>
      <p className="mt-4 text-gray-500 dark:text-gray-400 font-medium animate-pulse">Loading...</p>
    </div>
  );
};

export const SkeletonCard = () => {
  return (
    <div className="w-full h-full glassmorphism-card p-6 rounded-2xl animate-pulse flex flex-col gap-4">
      <div className="w-full h-40 bg-gray-300 dark:bg-white/10 rounded-xl" />
      <div className="w-3/4 h-6 bg-gray-300 dark:bg-white/10 rounded-md" />
      <div className="w-full h-4 bg-gray-300 dark:bg-white/10 rounded-md mt-2" />
      <div className="w-5/6 h-4 bg-gray-300 dark:bg-white/10 rounded-md" />
      <div className="mt-auto flex gap-2">
        <div className="w-1/3 h-8 bg-gray-300 dark:bg-white/10 rounded-md" />
        <div className="w-1/3 h-8 bg-gray-300 dark:bg-white/10 rounded-md" />
      </div>
    </div>
  );
};
