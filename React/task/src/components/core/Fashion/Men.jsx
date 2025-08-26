import React from "react";
import { motion } from "framer-motion";
import { Shirt } from "lucide-react";
import { CarouselDemo } from "../../ui/demo/CarouselDemo";
// import { AnimatedTestimonialsDemo } from "../../ui/demo/AnimatedTestimonialsDemo";

const Men = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-[35vh] bg-blue-50 flex flex-col items-center justify-center p-10"
    >
      {/* <Shirt size={64} className="text-blue-700 mb-4" />
      <h1 className="text-5xl font-bold text-blue-800 mb-4">
        Men's Collection
      </h1>
      <p className="text-xl text-blue-600 text-center max-w-2xl">
        Explore the latest trends in men’s fashion — from formal wear to
        streetwear.
      </p> */}
      <CarouselDemo />
      {/* <AnimatedTestimonialsDemo /> */}
    </motion.div>
  );
};

export default Men;
