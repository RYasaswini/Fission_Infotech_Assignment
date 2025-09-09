import { useState } from "react";
import { motion } from "framer-motion";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/50 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-bold text-white"
        >
          Leo9 Clone
        </motion.div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-lg font-medium">
          {["Home", "Services", "Work", "About", "Contact"].map((item, i) => (
            <motion.li 
              key={i}
              whileHover={{ scale: 1.1, color: "#facc15" }}
              className="cursor-pointer"
            >
              {item}
            </motion.li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <motion.div 
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          className="md:hidden absolute top-0 right-0 h-screen w-2/3 bg-black/90 p-8 flex flex-col gap-6 text-xl"
        >
          <button 
            className="self-end text-2xl"
            onClick={() => setOpen(false)}
          >
            ✕
          </button>
          {["Home", "Services", "Work", "About", "Contact"].map((item, i) => (
            <div key={i} className="hover:text-yellow-400 cursor-pointer">{item}</div>
          ))}
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
