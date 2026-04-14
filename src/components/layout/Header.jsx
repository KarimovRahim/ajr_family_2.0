// components/layout/Header.jsx
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { InstallButton } from '../ui/InstallButton';
import { 
  FiMenu, FiX, FiShoppingCart, FiHome, FiInfo, FiMessageSquare, FiMail, FiBookOpen
} from 'react-icons/fi';

const navLinks = [
  { label: "Главная", path: "/", icon: FiHome },
  { label: "Меню", path: "/menu", icon: FiBookOpen },
  { label: "О нас", path: "/#about", icon: FiInfo, hash: true },
  { label: "Отзывы", path: "/#reviews", icon: FiMessageSquare, hash: true },
  { label: "Контакты", path: "/#contact", icon: FiMail, hash: true },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { getTotalItems, setIsCartOpen } = useCart();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
    setMobileOpen(false);
  };

  const totalItems = getTotalItems();

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-[#0F1113]/90 backdrop-blur-xl border-b border-[#45C14A]/20" : "bg-transparent"
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-[60px] h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#45C14A] to-[#1F6E33] flex items-center justify-center overflow-hidden">
            <img
              src="/ajr-icon.ico"
              alt="AJR Family"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.style.display = 'none';
                e.target.parentElement.innerHTML = '<span className="font-[\'Playfair_Display\'] text-white text-base font-bold">A</span>';
              }}
            />
          </div>
          <div className="text-left">
            <div className="font-['Playfair_Display'] text-[#45C14A] text-[15px] font-bold leading-tight">AJR Family</div>
            <div className="text-white/50 text-[8px] tracking-[0.2em] uppercase">Семейный ресторан</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            link.hash ? (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => handleHashClick(e, link.path)}
                className="text-sm font-medium tracking-wide transition-colors flex items-center gap-1.5 text-white/75 hover:text-[#45C14A]"
              >
                <link.icon size={14} />
                {link.label}
              </a>
            ) : (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium tracking-wide transition-colors flex items-center gap-1.5 ${
                  location.pathname === link.path ? "text-[#45C14A]" : "text-white/75 hover:text-[#45C14A]"
                }`}
              >
                <link.icon size={14} />
                {link.label}
              </Link>
            )
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          {/* Кнопка установки PWA */}
          <InstallButton />
          
          <a
            href="/#reservation"
            onClick={(e) => handleHashClick(e, '/#reservation')}
            className="hidden sm:block px-4 py-2 rounded-full bg-gradient-to-r from-[#45C14A] to-[#1F6E33] text-white text-xs font-semibold tracking-wide hover:scale-105 transition-all duration-300 shadow-lg shadow-[#45C14A]/30"
          >
            Забронировать
          </a>

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 rounded-full hover:bg-white/10 transition-colors"
          >
            <FiShoppingCart size={20} className="text-white/80" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#45C14A] text-white text-[10px] flex items-center justify-center font-bold">
                {totalItems}
              </span>
            )}
          </button>

          <button className="md:hidden text-white" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-[#0F1113]/95 backdrop-blur-xl border-t border-[#45C14A]/20 p-6"
          >
            {navLinks.map((link) => (
              link.hash ? (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => handleHashClick(e, link.path)}
                  className="block w-full text-left py-3 text-white/85 text-base border-b border-white/10 flex items-center gap-2"
                >
                  <link.icon size={16} />
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className="block w-full text-left py-3 text-white/85 text-base border-b border-white/10 flex items-center gap-2"
                >
                  <link.icon size={16} />
                  {link.label}
                </Link>
              )
            ))}
            <a
              href="/#reservation"
              onClick={(e) => handleHashClick(e, '/#reservation')}
              className="block w-full text-left py-3 text-[#45C14A] text-base font-semibold flex items-center gap-2"
            >
              Забронировать стол
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}