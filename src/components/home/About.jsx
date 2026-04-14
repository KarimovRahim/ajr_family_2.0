import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const INTERIOR_IMAGE = "https://images.unsplash.com/photo-1758612798971-a8adb6cba7eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=900";

const aboutStats = [
  { value: "15+", label: "Лет традиций" },
  { value: "50K+", label: "Довольных гостей" },
  { value: "120+", label: "Блюд в меню" },
  { value: "4.6★", label: "Рейтинг" },
];

export function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" ref={ref} className="bg-gradient-to-b from-[#0F1113] to-[#111614] py-24">
      <div className="max-w-[1280px] mx-auto px-6 md:px-[60px] grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="rounded-2xl overflow-hidden aspect-[4/5] relative">
            <img src={INTERIOR_IMAGE} alt="Интерьер ресторана" className="w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F1113]/50 via-transparent to-transparent" />
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="absolute -bottom-6 -right-6 bg-[#0F1113]/90 backdrop-blur-xl border border-[#C9A86A]/30 rounded-2xl p-6 shadow-2xl"
          >
            <div className="text-[#C9A86A] font-['Playfair_Display'] text-4xl font-bold leading-none">15+</div>
            <div className="text-white/60 text-xs mt-1">Лет вместе с вами</div>
          </motion.div>
          <div className="absolute top-10 -left-1 w-1 h-20 bg-gradient-to-b from-[#45C14A] to-transparent rounded-full" />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="text-[#45C14A] text-[11px] font-semibold tracking-[0.25em] uppercase block mb-4">
            Наша история
          </span>
          <h2 className="font-['Playfair_Display'] text-white text-[clamp(28px,3.5vw,44px)] font-bold leading-[1.15] mb-6">
            Семейные традиции, <em className="text-[#45C14A] not-italic">переданные через поколения</em>
          </h2>
          <p className="text-white/65 text-sm font-light leading-relaxed mb-5">
            Кафе AJR Family — это больше, чем ресторан. Это место, где каждый гость чувствует себя как дома. 
            Мы открылись в 2010 году с простой миссией: угощать людей блюдами, приготовленными с душой и настоящей любовью.
          </p>
          <p className="text-white/65 text-sm font-light leading-relaxed mb-10">
            Наши рецепты — это живое наследие, передаваемое от бабушек и дедушек. Мы используем только свежие местные 
            продукты и готовим каждое блюдо так, как готовили бы для собственной семьи.
          </p>
          
          <div className="grid grid-cols-2 gap-5 mb-10">
            {aboutStats.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-5"
              >
                <div className="font-['Playfair_Display'] text-[#C9A86A] text-3xl font-bold">{s.value}</div>
                <div className="text-white/50 text-xs mt-1">{s.label}</div>
              </motion.div>
            ))}
          </div>
          
          <a
            href="/#about"
            className="inline-block bg-gradient-to-r from-[#45C14A] to-[#1F6E33] text-white rounded-full px-8 py-3.5 text-sm font-semibold shadow-lg shadow-[#45C14A]/30 hover:scale-105 transition-all duration-300"
          >
            Узнать больше о нас
          </a>
        </motion.div>
      </div>
    </section>
  );
}