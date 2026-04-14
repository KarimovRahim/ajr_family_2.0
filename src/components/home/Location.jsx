import { motion } from 'framer-motion';
import { FiMapPin, FiPhone, FiClock, FiExternalLink } from 'react-icons/fi';

const fallbackHours = [
  { day: "Понедельник — Пятница", time: "09:00 — 00:00" },
  { day: "Суббота — Воскресенье", time: "09:00 — 00:00" },
  { day: "Праздничные дни", time: "09:00 — 00:00" }
];

export function Location({ hours, loading }) {
  if (loading) {
    return (
      <section className="bg-[#111614] py-24">
        <div className="text-center">
          <div className="inline-block w-8 h-8 border-2 border-[#45C14A] border-t-transparent rounded-full animate-spin" />
        </div>
      </section>
    );
  }

  const displayHours = hours.length > 0 ? hours : fallbackHours;

  return (
    <section id="contact" className="bg-[#111614] py-24">
      <div className="max-w-[1280px] mx-auto px-6 md:px-[60px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#45C14A] text-[11px] font-semibold tracking-[0.25em] uppercase block mb-4">
            Как нас найти
          </span>
          <h2 className="font-['Playfair_Display'] text-white text-[clamp(28px,4vw,48px)] font-bold">
            Мы ждём вас
          </h2>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <div className="bg-white/5 border border-white/10 rounded-2xl p-7">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#45C14A]/20 border border-[#45C14A]/40 flex items-center justify-center">
                  <FiMapPin size={20} color="#45C14A" />
                </div>
                <div>
                  <div className="text-white/50 text-[11px] font-semibold tracking-[0.15em] uppercase mb-2">
                    Адрес
                  </div>
                  <div className="text-white text-sm leading-relaxed">
                    г. Худжанд, проспект Ёва<br />
                    ул. Ёва, 16
                  </div>
                  <a 
                    href="https://maps.google.com" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="inline-flex items-center gap-1.5 text-[#45C14A] text-xs font-medium mt-2.5 hover:gap-2 transition-all"
                  >
                    Открыть на картах <FiExternalLink size={12} />
                  </a>
                </div>
              </div>
            </div>
            
            <div className="bg-white/5 border border-white/10 rounded-2xl p-7">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#C9A86A]/20 border border-[#C9A86A]/40 flex items-center justify-center">
                  <FiPhone size={20} color="#C9A86A" />
                </div>
                <div>
                  <div className="text-white/50 text-[11px] font-semibold tracking-[0.15em] uppercase mb-2">
                    Телефон
                  </div>
                  <a href="tel:+992920002424" className="text-white text-lg font-semibold block mb-1 hover:text-[#45C14A] transition-colors">
                    +992 92 000-24-24
                  </a>
                  <a href="tel:+992920002424" className="text-white/50 text-sm hover:text-[#45C14A] transition-colors">
                    +992 92 000-24-24
                  </a>
                </div>
              </div>
            </div>
            
            <div className="bg-white/5 border border-white/10 rounded-2xl p-7">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#45C14A]/20 border border-[#45C14A]/40 flex items-center justify-center">
                  <FiClock size={20} color="#45C14A" />
                </div>
                <div className="flex-1">
                  <div className="text-white/50 text-[11px] font-semibold tracking-[0.15em] uppercase mb-4">
                    Часы работы
                  </div>
                  {displayHours.map((h, i) => (
                    <div 
                      key={i} 
                      className={`flex justify-between items-center ${
                        i < displayHours.length - 1 ? "pb-3 mb-3 border-b border-white/10" : ""
                      }`}
                    >
                      <span className="text-white/60 text-xs">{h.day}</span>
                      <span className="text-[#45C14A] text-xs font-semibold">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden h-[500px] border border-white/10 relative group"
          >
            <iframe 
              title="Кафе AJR Family Location" 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3044.5179321749442!2d69.5993785!3d40.2642436!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38b1b391e33a8569%3A0x4260a427f1d10fb0!2z0JrQsNGE0LUg0JDQp9Cg!5e0!3m2!1sru!2s!4v1775302256204!5m2!1sru!2s" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: "invert(0.9) hue-rotate(180deg) saturate(0.5)" }} 
              allowFullScreen 
              loading="lazy" 
              className="group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute bottom-6 left-6 bg-[#0F1113]/90 backdrop-blur-xl border border-[#45C14A]/30 rounded-xl px-4 py-3.5 flex items-center gap-2.5">
              <FiMapPin size={16} color="#45C14A" />
              <span className="text-white text-xs font-medium">Кафе AJR Family</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}