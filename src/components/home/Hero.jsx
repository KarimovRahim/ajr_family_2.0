import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiChevronDown } from 'react-icons/fi';

const HERO_IMAGE = "https://images.unsplash.com/photo-1768982463473-9d94547f8814?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920";

export function Hero() {
  const parallaxRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      if (parallaxRef.current) {
        parallaxRef.current.style.transform = `translateY(${window.scrollY * 0.4}px)`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href) => {
    const element = document.querySelector(href);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      <div ref={parallaxRef} className="absolute inset-0 scale-110">
        <img src={HERO_IMAGE} alt="Кафе AJR Family Restaurant" className="w-full h-full object-cover" loading="eager" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F1113]/55 via-[#0F1113]/40 to-[#0F1113]/85" />
      
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex justify-center mb-6"
        >
          <span className="px-4 py-1.5 rounded-full border border-[#C9A86A]/50 text-[#C9A86A] text-[11px] font-medium tracking-[0.2em] uppercase bg-[#C9A86A]/10">
            Семейный ресторан · С 2023 года
          </span>
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-['Playfair_Display'] text-white text-[clamp(32px,8vw,72px)] font-bold leading-[1.1] tracking-[-0.01em] mb-6 text-center"
        >
          <span className="block sm:inline">Место, где семья</span>
          <span className="hidden sm:inline"> </span>
          <span className="block sm:inline">встречается</span>
          <br className="hidden sm:block" />
          <span className="inline-flex items-center justify-center gap-2 flex-wrap mt-2 sm:mt-0">
            <TypeAnimation
              sequence={[
                'со вкусом', 2000,
                'с теплом', 2000,
                'с радостью', 2000,
                'с традициями', 2000,
                'с уютом', 2000,
                'с счастьем', 2000,
                'с любовью', 2000
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="text-[#45C14A] inline-block relative"
              style={{
                display: 'inline-block',
                textShadow: '0 0 30px rgba(69,193,74,0.4)',
                minWidth: 'clamp(100px, 25vw, 180px)',
                fontWeight: 'bold',
                letterSpacing: '-0.02em'
              }}
            />
          </span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="text-white/75 text-[clamp(15px,2vw,18px)] font-light max-w-[560px] mx-auto mb-10 leading-relaxed"
        >
          Аутентичная кухня, тёплая атмосфера и семейные традиции, которые объединяют поколения за одним столом
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="/menu"
            className="px-8 py-4 rounded-full bg-gradient-to-r from-[#45C14A] to-[#1F6E33] text-white text-sm font-semibold tracking-wide hover:scale-105 transition-all duration-300 shadow-lg shadow-[#45C14A]/35 inline-block"
          >
            Посмотреть меню
          </a>
          <a
            href="/#reservation"
            onClick={(e) => { e.preventDefault(); scrollTo("#reservation"); }}
            className="px-8 py-4 rounded-full bg-white/10 text-white text-sm font-semibold tracking-wide border border-white/25 backdrop-blur-sm hover:scale-105 transition-all duration-300 inline-block"
          >
            Забронировать стол
          </a>
        </motion.div>
      </div>
      
      <motion.button
        onClick={() => scrollTo("#dishes")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.5 }, y: { repeat: Infinity, duration: 2 } }}
      >
        <span className="text-[11px] tracking-[0.15em] uppercase">Листайте</span>
        <FiChevronDown size={18} />
      </motion.button>
    </section>
  );
}