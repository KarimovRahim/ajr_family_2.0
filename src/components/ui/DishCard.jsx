import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { FiPlus, FiCheckCircle } from 'react-icons/fi';

export function DishCard({ dish, index, onDishClick }) {
  const [hovered, setHovered] = useState(false);
  const [added, setAdded] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const { addToCart } = useCart();

  const handleAdd = (e) => {
    e.stopPropagation();
    addToCart(dish);
    setAdded(true);
    setTimeout(() => setAdded(false), 1000);
  };

  const handleCardClick = () => {
    if (onDishClick) {
      onDishClick(dish);
    }
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={handleCardClick}
      className={`bg-white/5 border border-white/10 rounded-2xl overflow-hidden cursor-pointer transition-all duration-400 ${
        hovered ? "shadow-2xl -translate-y-2" : "shadow-lg"
      }`}
    >
      <div className="relative overflow-hidden h-[220px]">
        <img
          src={dish.image}
          alt={dish.name}
          className={`w-full h-full object-cover transition-transform duration-500 ${
            hovered ? "scale-110" : "scale-100"
          }`}
          loading="lazy"
          onError={(e) => {
            e.target.src = `https://placehold.co/600x400/1F1F1F/6B7280?text=${encodeURIComponent(dish.name.slice(0, 15))}`;
          }}
        />
        <div className={`absolute inset-0 transition-all duration-400 ${
          hovered
            ? "bg-gradient-to-t from-[#0F1113]/70 via-transparent to-transparent"
            : "bg-gradient-to-t from-[#0F1113]/50 via-transparent to-transparent"
        }`} />
        <span className="absolute top-3.5 left-3.5 bg-[#45C14A]/85 text-white text-[10px] font-semibold tracking-wide uppercase px-2.5 py-1 rounded-full">
          {dish.tag}
        </span>
      </div>
      <div className="p-5 pb-6">
        <h3 className="font-['Playfair_Display'] text-white text-xl font-semibold mb-2">{dish.name}</h3>
        <p className="text-white/55 text-xs font-light leading-relaxed mb-4">{dish.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-[#C9A86A] font-['Playfair_Display'] text-lg font-semibold">{dish.price}</span>
          <button
            onClick={handleAdd}
            className={`px-4 py-1.5 rounded-full border text-xs font-semibold transition-all duration-300 flex items-center gap-1 ${
              added
                ? "bg-[#45C14A] text-white border-[#45C14A]"
                : "border-[#45C14A]/50 bg-[#45C14A]/15 text-[#45C14A] hover:bg-[#45C14A] hover:text-white"
            }`}
          >
            {added ? <FiCheckCircle size={10} /> : <FiPlus size={10} />}
            {added ? "Добавлено" : "В корзину"}
          </button>
        </div>
      </div>
    </motion.div>
  );
}