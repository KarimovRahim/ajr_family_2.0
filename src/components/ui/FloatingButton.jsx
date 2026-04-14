import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCalendar } from 'react-icons/fi';

export function FloatingButton() {
  const [visible, setVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    const onScroll = () => {
      setVisible(window.scrollY > 400);
    };
    
    window.addEventListener("scroll", onScroll);
    
    // Initial check
    onScroll();

    return () => {
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const scrollToReservation = () => {
    const element = document.querySelector("#reservation");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (isMobile) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 60 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 60 }}
          transition={{ 
            type: "spring", 
            damping: 20,
            stiffness: 300,
            mass: 0.8
          }}
          onClick={scrollToReservation}
          className="fixed bottom-8 right-8 z-40 flex items-center gap-3 px-5 py-3 rounded-full bg-gradient-to-r from-[#45C14A] to-[#1F6E33] text-white text-sm font-semibold shadow-lg shadow-[#45C14A]/40 hover:scale-105 hover:shadow-xl transition-all duration-300 group"
        >
          <FiCalendar size={18} className="group-hover:rotate-12 transition-transform duration-300" />
          <span>Забронировать</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}