import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiStar, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const fallbackReviews = [
  { id: 1, name: "Зафар Исмоилов", role: "Постоянный гость", text: "AJR Family — это наш семейный ресторан уже 5 лет. Каждый раз плов готовится идеально — нежное мясо, рассыпчатый рис. Персонал всегда приветливый и внимательный.", rating: 5, avatar: "З", color: "#45C14A" },
  { id: 2, name: "Нилуфар Каримова", role: "Отмечала день рождения", text: "Отмечали день рождения мамы — всё было просто великолепно! Красивое оформление стола, вкуснейший шашлык, и торт... отдельный восторг.", rating: 5, avatar: "Н", color: "#C9A86A" },
  { id: 3, name: "Бехзод Рашидов", role: "Пришёл с коллегами", text: "Корпоратив прошёл на высшем уровне. Вместительный зал, отличное меню на любой вкус, быстрое обслуживание. Атмосфера очень тёплая.", rating: 5, avatar: "Б", color: "#45C14A" }
];

export function Testimonials({ reviews, loading }) {
  const [current, setCurrent] = useState(0);

  if (loading) {
    return (
      <section className="bg-gradient-to-b from-[#111614] to-[#0F1113] py-24">
        <div className="text-center">
          <div className="inline-block w-8 h-8 border-2 border-[#45C14A] border-t-transparent rounded-full animate-spin" />
        </div>
      </section>
    );
  }

  const displayReviews = reviews.length > 0 ? reviews : fallbackReviews;
  const visible = [
    displayReviews[current % displayReviews.length],
    displayReviews[(current + 1) % displayReviews.length],
    displayReviews[(current + 2) % displayReviews.length]
  ];
  
  const prev = () => setCurrent((c) => (c - 1 + displayReviews.length) % displayReviews.length);
  const next = () => setCurrent((c) => (c + 1) % displayReviews.length);
  const avgRating = (displayReviews.reduce((sum, r) => sum + r.rating, 0) / displayReviews.length).toFixed(1);

  return (
    <section id="reviews" className="bg-gradient-to-b from-[#111614] to-[#0F1113] py-24 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[radial-gradient(ellipse_at_center_bottom,rgba(69,193,74,0.06)_0%,transparent_70%)] pointer-events-none" />
      
      <div className="max-w-[1280px] mx-auto px-6 md:px-[60px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#45C14A] text-[11px] font-semibold tracking-[0.25em] uppercase block mb-4">Отзывы</span>
          <h2 className="font-['Playfair_Display'] text-white text-[clamp(28px,4vw,48px)] font-bold mb-4">Что говорят наши гости</h2>
          <p className="text-white/50 text-base font-light">Более 5 000 счастливых отзывов</p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center mb-12"
        >
          <div className="inline-flex items-center gap-3 bg-[#C9A86A]/10 border border-[#C9A86A]/30 rounded-full px-7 py-3">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (<FiStar key={i} size={16} fill="#C9A86A" color="#C9A86A" />))}
            </div>
            <span className="text-[#C9A86A] font-['Playfair_Display'] text-lg font-bold">{avgRating}</span>
            <span className="text-white/50 text-xs">средний рейтинг</span>
          </div>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <AnimatePresence mode="popLayout">
            {visible.map((review, i) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-8"
              >
                <div className="flex gap-1 mb-5">
                  {[...Array(review.rating)].map((_, j) => (<FiStar key={j} size={14} fill="#C9A86A" color="#C9A86A" />))}
                </div>
                <div className="font-['Playfair_Display'] text-5xl leading-none mb-4 opacity-40" style={{ color: review.color }}>"</div>
                <p className="text-white/75 text-sm font-light leading-relaxed mb-6">{review.text}</p>
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full flex items-center justify-center text-white font-['Playfair_Display'] text-lg font-bold" style={{ background: `linear-gradient(135deg, ${review.color}, ${review.color}80)` }}>
                    {review.avatar}
                  </div>
                  <div>
                    <div className="text-white text-sm font-semibold">{review.name}</div>
                    <div className="text-white/40 text-xs">{review.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        
        <div className="flex justify-center gap-4">
          <button onClick={prev} className="w-12 h-12 rounded-full bg-white/10 border border-white/15 text-white hover:bg-[#45C14A] hover:border-[#45C14A] transition-all duration-300 flex items-center justify-center">
            <FiChevronLeft size={20} />
          </button>
          <button onClick={next} className="w-12 h-12 rounded-full bg-[#45C14A] text-white hover:bg-[#1F6E33] transition-all duration-300 flex items-center justify-center">
            <FiChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}