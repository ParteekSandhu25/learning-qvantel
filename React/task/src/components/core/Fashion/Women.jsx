import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const Women = () => {
  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-[35vh] bg-pink-50 flex flex-col items-center justify-center p-10"
    >
      <Sparkles size={64} className="text-pink-600 mb-4" />
      <h1 className="text-5xl font-bold text-pink-700 mb-4">
        Women’s Collection
      </h1>
      <p className="text-xl text-pink-600 text-center max-w-2xl">
        Dive into elegant, bold, and trendy women’s fashion for every occasion.
      </p>
    </motion.div>
  );
};

export default Women;
