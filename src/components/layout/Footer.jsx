import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FiMapPin, FiPhone, FiClock, FiSend, FiHome, FiInfo, FiMessageSquare, FiMail, FiBookOpen
} from 'react-icons/fi';
import { FaInstagram, FaFacebook, FaYoutube } from 'react-icons/fa';

const navLinks = [
  { label: "Главная", path: "/", icon: FiHome },
  { label: "Меню", path: "/menu", icon: FiBookOpen },
  { label: "О нас", path: "/#about", icon: FiInfo, hash: true },
  { label: "Отзывы", path: "/#reviews", icon: FiMessageSquare, hash: true },
  { label: "Контакты", path: "/#contact", icon: FiMail, hash: true },
];

const socials = [
  { icon: FaInstagram, href: "#", label: "Instagram", color: "#E1306C" },
  { icon: FaFacebook, href: "#", label: "Facebook", color: "#1877F2" },
  { icon: FaYoutube, href: "#", label: "YouTube", color: "#FF0000" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const location = useLocation();

  const handleHashClick = (e, path) => {
    e.preventDefault();
    const hash = path.split('#')[1];
    
    if (location.pathname !== '/') {
      window.location.href = path;
    } else {
      const element = document.getElementById(hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleSubscribe = (e) => { 
    e.preventDefault(); 
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 3000);
      setEmail("");
    }
  };

  return (
    <footer className="bg-[#080a0b] border-t border-white/10 pt-20">
      <div className="max-w-[1280px] mx-auto px-6 md:px-[60px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-white/10">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#45C14A] to-[#1F6E33] flex items-center justify-center overflow-hidden">
                <img
                  src="/ajr-icon.ico"
                  alt="AJR Family"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = '<span className="font-[\'Playfair_Display\'] text-white text-lg font-bold">A</span>';
                  }}
                />
              </div>
              <div>
                <div className="font-['Playfair_Display'] text-[#45C14A] text-[28px] font-bold leading-tight">AJR Family</div>
                <div className="text-white/50 text-[8px] tracking-[0.2em] uppercase">Семейный ресторан</div>
              </div>
            </div>
            <p className="text-white/45 text-sm leading-relaxed mb-7 max-w-[280px]">
              Семейный ресторан, где каждое блюдо приготовлено с любовью и уважением к традициям. 
              Место, где семья встречается со вкусом.
            </p>
            <div className="flex gap-3">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a 
                    key={s.label} 
                    href={s.href} 
                    className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-white/50 hover:bg-[#E1306C]/20 hover:border-[#E1306C]/50 hover:text-[#E1306C] transition-all duration-300"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h4 className="text-white text-xs font-semibold tracking-[0.1em] uppercase mb-5">Навигация</h4>
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                link.hash ? (
                  <a
                    key={link.path}
                    href={link.path}
                    onClick={(e) => handleHashClick(e, link.path)}
                    className="text-white/45 text-sm hover:text-[#45C14A] transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    <link.icon size={12} />
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="text-white/45 text-sm hover:text-[#45C14A] transition-colors flex items-center gap-2"
                  >
                    <link.icon size={12} />
                    {link.label}
                  </Link>
                )
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white text-xs font-semibold tracking-[0.1em] uppercase mb-5">Контакты</h4>
            <div className="flex flex-col gap-4">
              <div className="flex gap-2.5">
                <FiMapPin size={15} color="#45C14A" className="shrink-0 mt-0.5" />
                <span className="text-white/45 text-xs leading-relaxed">г. Худжанд, ул. Ёва, 16</span>
              </div>
              <div className="flex gap-2.5">
                <FiPhone size={15} color="#45C14A" />
                <a href="tel:+992920002424" className="text-white/45 text-xs">+992 92 000-24-24</a>
              </div>
              <div className="flex gap-2.5">
                <FiClock size={15} color="#45C14A" />
                <span className="text-white/45 text-xs">Ежедневно: 09:00 — 00:00</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white text-xs font-semibold tracking-[0.1em] uppercase mb-3">Подписаться на новости</h4>
            <p className="text-white/40 text-xs leading-relaxed mb-5">
              Узнавайте первыми об акциях, новых блюдах и специальных вечерах
            </p>
            {subscribed ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[#45C14A]/20 border border-[#45C14A]/30 rounded-xl p-3.5 text-[#45C14A] text-xs text-center"
              >
                ✓ Вы успешно подписались!
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Ваш email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  required 
                  className="flex-1 bg-white/10 border border-white/15 rounded-xl px-3.5 py-3 text-white text-xs outline-none focus:border-[#45C14A] transition-all" 
                />
                <button 
                  type="submit" 
                  className="bg-gradient-to-r from-[#45C14A] to-[#1F6E33] rounded-xl w-10 h-10 flex items-center justify-center text-white hover:scale-105 transition-all duration-300"
                >
                  <FiSend size={15} />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center py-6 gap-2">
          <span className="text-white/25 text-xs">© 2025 Кафе AJR Family. Все права защищены.</span>
          <span className="text-white/25 text-xs">Сделано с ❤️ для семьи</span>
        </div>
      </div>
    </footer>
  );
}