import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { FiPlus, FiCheckCircle, FiChevronRight } from 'react-icons/fi';
import { useState } from 'react';
import { SkeletonGrid } from '../ui/Loader';
import { DishModal } from '../ui/DishModal';

export function MenuPreview({ dishes, loading }) {
  const { addToCart } = useCart();
  const [addedId, setAddedId] = useState(null);
  const [selectedDish, setSelectedDish] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (loading) {
    return (
      <section className="bg-[#0F1113] py-24">
        <div className="max-w-[1280px] mx-auto px-6 md:px-[60px]">
          <div className="text-center mb-12">
            <div className="h-4 w-32 bg-white/10 rounded-full mx-auto mb-4 animate-pulse" />
            <div className="h-10 w-80 bg-white/10 rounded-lg mx-auto mb-4 animate-pulse" />
            <div className="h-6 w-64 bg-white/10 rounded-lg mx-auto animate-pulse" />
          </div>
          <SkeletonGrid count={6} />
        </div>
      </section>
    );
  }

  const handleAdd = (e, dish) => {
    e.stopPropagation();
    addToCart(dish);
    setAddedId(dish.id);
    setTimeout(() => setAddedId(null), 1000);
  };

  const handleDishClick = (dish) => {
    setSelectedDish(dish);
    setIsModalOpen(true);
  };

  return (
    <>
      <section className="bg-[#0F1113] py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(69,193,74,0.05)_0%,transparent_50%),radial-gradient(circle_at_80%_20%,rgba(201,168,106,0.04)_0%,transparent_50%)] pointer-events-none" />
        
        <div className="max-w-[1280px] mx-auto px-6 md:px-[60px]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-[#45C14A] text-[11px] font-semibold tracking-[0.25em] uppercase block mb-4">
              Популярные блюда
            </span>
            <h2 className="font-['Playfair_Display'] text-white text-[clamp(28px,4vw,48px)] font-bold mb-4">
              Любимые блюда наших гостей
            </h2>
            <p className="text-white/50 text-base font-light max-w-[480px] mx-auto">
              Попробуйте наши хиты, которые выбирают чаще всего
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {dishes.slice(0, 6).map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                onClick={() => handleDishClick(item)}
                className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-[#45C14A]/40 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              >
                <div className="relative overflow-hidden h-[200px]">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F1113]/80 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 bg-[#45C14A]/90 text-white text-[10px] font-semibold px-2.5 py-1 rounded-full">
                    {item.tag}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-['Playfair_Display'] text-white text-xl font-semibold mb-2">{item.name}</h3>
                  <p className="text-white/45 text-xs leading-relaxed mb-4 line-clamp-2">{item.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-[#C9A86A] font-['Playfair_Display'] text-lg font-bold">{item.price}</span>
                    <button
                      onClick={(e) => handleAdd(e, item)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 flex items-center gap-1 ${
                        addedId === item.id
                          ? "bg-[#45C14A] text-white"
                          : "bg-[#45C14A]/15 text-[#45C14A] border border-[#45C14A]/30 hover:bg-[#45C14A] hover:text-white"
                      }`}
                    >
                      {addedId === item.id ? <FiCheckCircle size={10} /> : <FiPlus size={10} />}
                      {addedId === item.id ? "Добавлено" : "В корзину"}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              to="/menu"
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#45C14A] to-[#1F6E33] text-white text-sm font-semibold hover:scale-105 transition-all duration-300 shadow-lg shadow-[#45C14A]/30 inline-flex items-center gap-2"
            >
              Смотреть полное меню
              <FiChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <DishModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        dish={selectedDish}
      />
    </>
  );
}