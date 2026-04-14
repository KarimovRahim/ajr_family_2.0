// components/ui/DishModal.jsx
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiX, FiPlus, FiMinus, FiShoppingCart, FiCheck, 
  FiClock, FiUsers, FiHeart, FiShare2, FiChevronRight,
  FiInfo
} from 'react-icons/fi';
import { FaFire, FaLeaf, FaStar } from 'react-icons/fa';
import { GiChefToque } from 'react-icons/gi';
import { useCart } from '../../context/CartContext';

export function DishModal({ isOpen, onClose, dish }) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const [activeTab, setActiveTab] = useState('info');
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setQuantity(1);
      setIsAdded(false);
      setActiveTab('info');
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  if (!dish) return null;

  const handleAddToCart = () => {
    addToCart(dish, quantity);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 1000);
  };

  const getNumericPrice = (priceStr) => {
    return parseFloat(priceStr.replace(/[^\d]/g, ''));
  };

  // Демо-данные для демонстрации
  const nutritionInfo = {
    calories: '420 ккал',
    proteins: '18 г',
    fats: '22 г',
    carbs: '38 г',
    weight: '350 г'
  };

  const ingredients = [
    'Отборная говядина', 'Свежие овощи', 'Специальный соус', 
    'Зелень', 'Специи', 'Чеснок'
  ];

  const cookingTime = '25-30 мин';
  const portions = '1-2 персоны';

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[2000]"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-[2001] flex items-center justify-center p-4 md:p-6"
          >
            <div className="relative w-full max-w-5xl max-h-[90vh] bg-gradient-to-br from-[#0F1113] to-[#1a1c1f] rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
              
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 text-white/70 hover:text-white hover:bg-[#45C14A] hover:border-[#45C14A] transition-all duration-300 flex items-center justify-center"
              >
                <FiX size={20} />
              </button>

              {/* Action buttons - top right */}
              <div className="absolute top-4 right-16 z-10 flex gap-2">
                <button
                  onClick={() => setIsLiked(!isLiked)}
                  className={`w-10 h-10 rounded-full backdrop-blur-sm border transition-all duration-300 flex items-center justify-center ${
                    isLiked 
                      ? 'bg-red-500/20 border-red-500 text-red-500' 
                      : 'bg-black/40 border-white/20 text-white/70 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <FiHeart size={18} fill={isLiked ? 'currentColor' : 'none'} />
                </button>
                <button className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 text-white/70 hover:text-white hover:bg-white/10 transition-all duration-300 flex items-center justify-center">
                  <FiShare2 size={18} />
                </button>
              </div>

              <div className="flex flex-col md:flex-row h-full">
                {/* Image Section */}
                <div className="relative md:w-2/5 h-[250px] md:h-auto overflow-hidden">
                  <motion.img
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.6 }}
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F1113] via-[#0F1113]/40 to-transparent md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-[#0F1113]" />
                  
                  {/* Badges on image */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    <span className="px-3 py-1.5 bg-[#45C14A] text-white text-xs font-bold rounded-full shadow-lg flex items-center gap-1">
                      <FaFire size={12} />
                      ХИТ ПРОДАЖ
                    </span>
                    <span className="px-3 py-1.5 bg-black/50 backdrop-blur-sm border border-white/20 text-white text-xs font-medium rounded-full flex items-center gap-1">
                      <FaLeaf size={12} />
                      {dish.tag}
                    </span>
                  </div>

                  {/* Rating badge */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-1 px-3 py-1.5 bg-black/60 backdrop-blur-sm rounded-full border border-[#C9A86A]/30">
                    <FaStar size={12} className="text-[#C9A86A]" />
                    <span className="text-white text-xs font-semibold">4.8</span>
                    <span className="text-white/50 text-xs">(124 отзыва)</span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="flex-1 p-6 md:p-8 overflow-y-auto">
                  {/* Header */}
                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-2">
                      <GiChefToque size={16} className="text-[#45C14A]" />
                      <span className="text-[#45C14A] text-xs font-semibold tracking-wider uppercase">
                        Шеф-повар рекомендует
                      </span>
                    </div>
                    <h2 className="font-['Playfair_Display'] text-white text-3xl md:text-4xl font-bold mb-2">
                      {dish.name}
                    </h2>
                    <p className="text-white/60 text-sm leading-relaxed">
                      {dish.description}
                    </p>
                  </div>

                  {/* Price and Meta */}
                  <div className="flex items-center justify-between mb-6 pb-6 border-b border-white/10">
                    <div>
                      <span className="text-white/40 text-xs block mb-1">Цена</span>
                      <span className="text-[#C9A86A] font-['Playfair_Display'] text-3xl font-bold">
                        {dish.price}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <div className="w-8 h-8 mx-auto mb-1 rounded-full bg-white/10 flex items-center justify-center">
                          <FiClock size={14} className="text-[#45C14A]" />
                        </div>
                        <span className="text-white/50 text-[10px] block">{cookingTime}</span>
                      </div>
                      <div className="text-center">
                        <div className="w-8 h-8 mx-auto mb-1 rounded-full bg-white/10 flex items-center justify-center">
                          <FiUsers size={14} className="text-[#45C14A]" />
                        </div>
                        <span className="text-white/50 text-[10px] block">{portions}</span>
                      </div>
                    </div>
                  </div>

                  {/* Tabs */}
                  <div className="flex gap-1 mb-6 bg-white/5 p-1 rounded-2xl">
                    {[
                      { id: 'info', label: 'Описание', icon: FiInfo },
                      { id: 'ingredients', label: 'Состав', icon: FaLeaf },
                      { id: 'nutrition', label: 'КБЖУ', icon: FaFire }
                    ].map(tab => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
                          activeTab === tab.id
                            ? 'bg-gradient-to-r from-[#45C14A] to-[#1F6E33] text-white shadow-lg'
                            : 'text-white/50 hover:text-white/80 hover:bg-white/5'
                        }`}
                      >
                        <tab.icon size={12} />
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {/* Tab Content */}
                  <div className="mb-6 min-h-[120px]">
                    <AnimatePresence mode="wait">
                      {activeTab === 'info' && (
                        <motion.div
                          key="info"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="space-y-3"
                        >
                          <p className="text-white/70 text-sm leading-relaxed">
                            Это блюдо — настоящая жемчужина нашей кухни. Мы используем только свежайшие ингредиенты и готовим по традиционному рецепту, который передается из поколения в поколение.
                          </p>
                          <p className="text-white/50 text-sm leading-relaxed">
                            Идеально сочетается с бокалом красного сухого вина или свежевыжатым гранатовым соком.
                          </p>
                        </motion.div>
                      )}

                      {activeTab === 'ingredients' && (
                        <motion.div
                          key="ingredients"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="grid grid-cols-2 gap-2"
                        >
                          {ingredients.map((item, i) => (
                            <div key={i} className="flex items-center gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-[#45C14A]" />
                              <span className="text-white/70 text-sm">{item}</span>
                            </div>
                          ))}
                        </motion.div>
                      )}

                      {activeTab === 'nutrition' && (
                        <motion.div
                          key="nutrition"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="grid grid-cols-5 gap-3"
                        >
                          {Object.entries(nutritionInfo).map(([key, value]) => (
                            <div key={key} className="text-center p-3 bg-white/5 rounded-xl border border-white/10">
                              <span className="text-[#45C14A] text-lg font-bold block">{value.split(' ')[0]}</span>
                              <span className="text-white/40 text-[10px] uppercase tracking-wider">
                                {key === 'calories' ? 'ккал' : 
                                 key === 'proteins' ? 'белки' : 
                                 key === 'fats' ? 'жиры' : 
                                 key === 'carbs' ? 'углеводы' : 'вес'}
                              </span>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Add to cart section */}
                  <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                    <div className="flex items-center gap-2 bg-white/5 rounded-2xl p-1 border border-white/10">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-white/70 hover:bg-[#45C14A]/20 hover:text-[#45C14A] transition-all"
                      >
                        <FiMinus size={18} />
                      </button>
                      <span className="text-white text-lg font-semibold w-8 text-center">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-white/70 hover:bg-[#45C14A]/20 hover:text-[#45C14A] transition-all"
                      >
                        <FiPlus size={18} />
                      </button>
                    </div>

                    <button
                      onClick={handleAddToCart}
                      className={`flex-1 py-3.5 rounded-2xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                        isAdded
                          ? 'bg-gradient-to-r from-[#45C14A] to-[#1F6E33] text-white shadow-lg shadow-[#45C14A]/30'
                          : 'bg-gradient-to-r from-[#45C14A] to-[#1F6E33] text-white hover:scale-[1.02] shadow-lg shadow-[#45C14A]/30'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <FiCheck size={18} />
                          Добавлено в корзину
                        </>
                      ) : (
                        <>
                          <FiShoppingCart size={18} />
                          Добавить в корзину • {(getNumericPrice(dish.price) * quantity).toLocaleString()} сомони
                        </>
                      )}
                    </button>
                  </div>

                  {/* Recommendation */}
                  <div className="mt-4 flex items-center gap-2 text-white/30 text-xs">
                    <FiChevronRight size={12} />
                    <span>Рекомендуем попробовать с нашим фирменным соусом</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}