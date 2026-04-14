import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useDataLoader } from '../hooks/useDataLoader';
import { DishModal } from '../components/ui/DishModal';
import { FiSearch, FiPlus, FiCheckCircle } from 'react-icons/fi';
import { 
  FaUtensils, 
  FaLeaf, 
  FaHeart, 
  FaBookOpen, 
  FaStar, 
  FaHome,
  FaHamburger
} from 'react-icons/fa';
import { GiChefToque } from 'react-icons/gi';

const menuCategories = [
  { id: "all", label: "Все блюда", icon: FaUtensils },
  { id: "main", label: "Основные блюда", icon: GiChefToque },
  { id: "salad", label: "Салаты", icon: FaLeaf },
  { id: "soup", label: "Супы", icon: FaHeart },
  { id: "dessert", label: "Десерты", icon: FaStar },
  { id: "bread", label: "Выпечка", icon: FaHome },
];

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [addedItemId, setAddedItemId] = useState(null);
  const [selectedDish, setSelectedDish] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { dishes, loading } = useDataLoader();
  const { addToCart } = useCart();

  const filteredItems = dishes.filter(item => {
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (e, item) => {
    e.stopPropagation();
    addToCart(item);
    setAddedItemId(item.id);
    setTimeout(() => setAddedItemId(null), 1000);
  };

  const handleDishClick = (item) => {
    setSelectedDish(item);
    setIsModalOpen(true);
  };

  if (loading) {
    return (
      <div className="bg-[#0F1113] min-h-screen pt-24 pb-20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-[60px]">
          <div className="text-center mb-12">
            <div className="h-4 w-24 bg-white/10 rounded-full mx-auto mb-4 animate-pulse" />
            <div className="h-12 w-96 bg-white/10 rounded-lg mx-auto mb-4 animate-pulse" />
            <div className="h-6 w-64 bg-white/10 rounded-lg mx-auto animate-pulse" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="animate-pulse bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                <div className="h-[200px] bg-white/10" />
                <div className="p-5">
                  <div className="h-6 bg-white/10 rounded-lg mb-3 w-3/4" />
                  <div className="h-4 bg-white/10 rounded-lg mb-2 w-full" />
                  <div className="h-4 bg-white/10 rounded-lg mb-4 w-2/3" />
                  <div className="flex justify-between items-center">
                    <div className="h-6 bg-white/10 rounded-lg w-20" />
                    <div className="h-8 bg-white/10 rounded-full w-24" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="bg-[#0F1113] min-h-screen pt-24 pb-20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-[60px]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="text-[#45C14A] text-[11px] font-semibold tracking-[0.25em] uppercase block mb-4">
              Наше меню
            </span>
            <h1 className="font-['Playfair_Display'] text-white text-[clamp(36px,5vw,56px)] font-bold mb-4">
              Гастрономическое <em className="text-[#45C14A] not-italic">путешествие</em>
            </h1>
            <p className="text-white/55 text-base font-light max-w-[560px] mx-auto">
              Откройте для себя аутентичные вкусы восточной кухни, приготовленные с любовью и уважением к традициям
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-12"
          >
            <div className="relative max-w-md mx-auto mb-8">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input
                type="text"
                placeholder="Поиск блюд..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/15 rounded-xl py-3.5 pl-12 pr-4 text-white text-sm outline-none focus:border-[#45C14A] focus:bg-[#45C14A]/5 transition-all"
              />
            </div>

            <div className="flex flex-wrap justify-center gap-2">
              {menuCategories.map((cat) => {
                const Icon = cat.icon;
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
                      isActive
                        ? "bg-gradient-to-r from-[#45C14A] to-[#1F6E33] text-white shadow-lg shadow-[#45C14A]/30"
                        : "bg-white/5 text-white/60 border border-white/15 hover:bg-white/10"
                    }`}
                  >
                    <Icon size={14} />
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.length === 0 ? (
              <div className="col-span-full text-center py-16">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white/5 flex items-center justify-center">
                  <FaUtensils size={32} className="text-white/30" />
                </div>
                <p className="text-white/40 text-lg">Блюда не найдены</p>
                <p className="text-white/25 text-sm mt-2">Попробуйте изменить поиск или категорию</p>
              </div>
            ) : (
              filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => handleDishClick(item)}
                  className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-[#45C14A]/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl cursor-pointer"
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
                        onClick={(e) => handleAddToCart(e, item)}
                        className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 flex items-center gap-1.5 ${
                          addedItemId === item.id
                            ? "bg-[#45C14A] text-white"
                            : "bg-[#45C14A]/15 text-[#45C14A] border border-[#45C14A]/30 hover:bg-[#45C14A] hover:text-white"
                        }`}
                      >
                        {addedItemId === item.id ? <FiCheckCircle size={12} /> : <FiPlus size={12} />}
                        {addedItemId === item.id ? "Добавлено" : "В корзину"}
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>

      <DishModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        dish={selectedDish}
      />
    </>
  );
}