import React from "react";
import { motion } from "framer-motion";
import { Baby } from "lucide-react";

const Kid = () => {
  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-[35vh] bg-yellow-50 flex flex-col items-center justify-center p-10"
    >
      <Baby size={64} className="text-yellow-600 mb-4" />
      <h1 className="text-5xl font-bold text-yellow-700 mb-4">
        Kids' Collection
      </h1>
      <p className="text-xl text-yellow-600 text-center max-w-2xl">
        Discover colorful and fun fashion for kids — comfort meets style!
      </p>
    </motion.div>
  );
};

export default Kid;
