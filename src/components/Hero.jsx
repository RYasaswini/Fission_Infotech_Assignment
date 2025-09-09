import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center px-6">
      <motion.h1 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-7xl font-bold leading-tight"
      >
        We Design Experiences <br /> that Inspire & Engage
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-6 text-lg md:text-xl max-w-2xl text-gray-300"
      >
        Creating digital products and brands with a blend of creativity, strategy, and technology.
      </motion.p>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="mt-10 px-8 py-4 bg-yellow-400 text-black font-semibold rounded-full shadow-lg"
      >
        Get Started
      </motion.button>
    </section>
  );
};

export default Hero;
