import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaLeaf, FaBookOpen, FaHome, FaHeart, FaStar } from 'react-icons/fa';
import { GiChefToque } from 'react-icons/gi';

const iconMap = {
  'Leaf': FaLeaf,
  'BookOpen': FaBookOpen,
  'Home': FaHome,
  'Heart': FaHeart,
  'Star': FaStar,
  'ChefHat': GiChefToque,
};

export function FeatureCard({ feature, index }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const Icon = typeof feature.icon === 'string' ? iconMap[feature.icon] || FaStar : feature.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`p-8 rounded-2xl cursor-default transition-all duration-400 ${
        hovered ? "bg-white/10 shadow-2xl -translate-y-1.5" : "bg-white/5"
      }`}
      style={{ border: hovered ? `1px solid ${feature.color}40` : "1px solid rgba(255,255,255,0.07)" }}
    >
      <div
        className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-400 border`}
        style={{ background: hovered ? `${feature.color}22` : "rgba(255,255,255,0.05)", borderColor: `${feature.color}30` }}
      >
        <Icon size={24} color={feature.color} />
      </div>
      <h3 className="font-['Playfair_Display'] text-white text-xl font-semibold mb-3">{feature.title}</h3>
      <p className="text-white/50 text-sm font-light leading-relaxed">{feature.desc}</p>
      <div
        className="h-0.5 rounded-full mt-6 transition-opacity duration-300"
        style={{ background: `linear-gradient(to right, ${feature.color}, transparent)`, opacity: hovered ? 1 : 0 }}
      />
    </motion.div>
  );
}