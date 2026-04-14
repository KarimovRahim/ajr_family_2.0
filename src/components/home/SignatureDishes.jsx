import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { DishCard } from '../ui/DishCard';
import { DishModal } from '../ui/DishModal';
import { SkeletonGrid } from '../ui/Loader';

export function SignatureDishes({ dishes, loading }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedDish, setSelectedDish] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDishClick = (dish) => {
    setSelectedDish(dish);
    setIsModalOpen(true);
  };

  if (loading) {
    return (
      <section className="bg-[#0F1113] py-24">
        <div className="max-w-[1280px] mx-auto px-6 md:px-[60px]">
          <div className="text-center mb-16">
            <div className="h-4 w-32 bg-white/10 rounded-full mx-auto mb-4" />
            <div className="h-10 w-96 bg-white/10 rounded-lg mx-auto mb-4" />
            <div className="h-6 w-64 bg-white/10 rounded-lg mx-auto" />
          </div>
          <SkeletonGrid count={6} />
        </div>
      </section>
    );
  }

  return (
    <>
      <section id="dishes" ref={ref} className="bg-[#0F1113] py-24">
        <div className="max-w-[1280px] mx-auto px-6 md:px-[60px]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <span className="text-[#45C14A] text-[11px] font-semibold tracking-[0.25em] uppercase block mb-4">
              Наши блюда
            </span>
            <h2 className="font-['Playfair_Display'] text-white text-[clamp(32px,4vw,48px)] font-bold mb-4">
              Фирменные блюда ресторана
            </h2>
            <p className="text-white/55 text-base font-light max-w-[500px] mx-auto">
              Каждое блюдо — это история, приготовленная с любовью и уважением к традициям
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {dishes.slice(0, 6).map((dish, i) => (
              <DishCard 
                key={dish.id} 
                dish={dish} 
                index={i} 
                onDishClick={handleDishClick}
              />
            ))}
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