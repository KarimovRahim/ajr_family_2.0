// components/layout/CartDrawer.jsx
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { 
  FiX, FiShoppingCart, FiTrash2, FiPlus, FiMinus, FiUser, FiPhone, 
  FiMail, FiMapPin, FiCreditCard, FiDollarSign, FiSmartphone, FiMap 
} from 'react-icons/fi';
import { useState } from 'react';

export function CartDrawer() {
  const { 
    cartItems, 
    removeFromCart, 
    updateQuantity, 
    getTotalPrice, 
    clearCart,
    isCartOpen, 
    setIsCartOpen,
    orderStep,
    orderDetails,
    updateOrderDetails,
    nextStep,
    prevStep,
    submitOrder,
    isProcessing
  } = useCart();
  
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState('');

  const getNumericPrice = (priceStr) => {
    return parseFloat(priceStr.replace(/[^\d]/g, ''));
  };

  // Валидация телефона
  const validatePhone = (phone) => {
    const cleanPhone = phone.replace(/\D/g, '');
    return cleanPhone.length >= 7 && cleanPhone.length <= 10;
  };

  // Проверка валидности формы
  const isDetailsFormValid = () => {
    if (!orderDetails.customerName || orderDetails.customerName.trim().length < 2) {
      return false;
    }
    
    if (!orderDetails.phone || !validatePhone(orderDetails.phone)) {
      return false;
    }
    
    if (orderDetails.deliveryMethod === 'delivery') {
      if (!orderDetails.address || orderDetails.address.trim().length < 5) {
        return false;
      }
    }
    
    return true;
  };

  const handleSubmitOrder = async () => {
    const result = await submitOrder();
    if (result.success) {
      setOrderId(result.orderId);
      setOrderSubmitted(true);
      setTimeout(() => {
        setOrderSubmitted(false);
        setIsCartOpen(false);
      }, 3000);
    } else {
      alert('Ошибка оформления заказа: ' + result.error);
    }
  };

  // Функция для получения текущего местоположения
  const getCurrentLocation = () => {
    setIsLocating(true);
    setLocationError('');

    if (!navigator.geolocation) {
      setLocationError('Геолокация не поддерживается вашим браузером');
      setIsLocating(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        
        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&addressdetails=1&accept-language=ru`
          );
          
          if (!response.ok) throw new Error('Ошибка получения адреса');
          
          const data = await response.json();
          
          let address = '';
          
          if (data.address) {
            const parts = [];
            if (data.address.road) parts.push(data.address.road);
            if (data.address.house_number) parts.push(data.address.house_number);
            if (data.address.suburb) parts.push(data.address.suburb);
            if (data.address.city || data.address.town) {
              parts.push(data.address.city || data.address.town);
            }
            if (data.address.country) parts.push(data.address.country);
            
            address = parts.join(', ');
          } else if (data.display_name) {
            address = data.display_name.split(',')[0];
          }
          
          if (address) {
            updateOrderDetails({ address: address });
            setLocationError('');
          } else {
            setLocationError('Не удалось определить адрес');
          }
        } catch (error) {
          console.error('Geocoding error:', error);
          setLocationError('Не удалось определить адрес по координатам');
        } finally {
          setIsLocating(false);
        }
      },
      (error) => {
        setIsLocating(false);
        switch(error.code) {
          case error.PERMISSION_DENIED:
            setLocationError('Разрешение на определение местоположения отклонено');
            break;
          case error.POSITION_UNAVAILABLE:
            setLocationError('Информация о местоположении недоступна');
            break;
          case error.TIMEOUT:
            setLocationError('Время ожидания определения местоположения истекло');
            break;
          default:
            setLocationError('Ошибка при определении местоположения');
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  };

  const renderCartStep = () => (
    <>
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {cartItems.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white/5 flex items-center justify-center">
              <FiShoppingCart size={32} className="text-white/30" />
            </div>
            <p className="text-white/40 text-sm">Ваша корзина пуста</p>
            <p className="text-white/25 text-xs mt-2">Добавьте блюда из меню</p>
          </div>
        ) : (
          cartItems.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white/5 rounded-2xl p-4 border border-white/10"
            >
              <div className="flex gap-4">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-20 h-20 rounded-xl object-cover"
                  loading="lazy"
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-white font-semibold text-sm">{item.name}</h3>
                      <span className="text-[#C9A86A] text-xs font-medium">{item.price}</span>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)} 
                      className="text-white/40 hover:text-red-400 transition-colors"
                    >
                      <FiTrash2 size={14} />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-2 bg-white/10 rounded-xl p-1">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)} 
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-white/70 hover:bg-[#45C14A]/20 transition-colors"
                      >
                        <FiMinus size={12} />
                      </button>
                      <span className="text-white text-sm w-6 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)} 
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-white/70 hover:bg-[#45C14A]/20 transition-colors"
                      >
                        <FiPlus size={12} />
                      </button>
                    </div>
                    <span className="text-[#45C14A] text-sm font-semibold">
                      {(getNumericPrice(item.price) * item.quantity).toLocaleString()} сомони
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {cartItems.length > 0 && (
        <div className="p-6 border-t border-white/10 bg-white/5">
          <div className="flex justify-between items-center mb-4">
            <span className="text-white/60 text-sm">Итого:</span>
            <span className="text-white text-2xl font-['Playfair_Display'] font-bold">
              {getTotalPrice().toLocaleString()} сомони
            </span>
          </div>
          <button
            onClick={nextStep}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-[#45C14A] to-[#1F6E33] text-white font-semibold shadow-lg shadow-[#45C14A]/30 hover:-translate-y-0.5 transition-all duration-300"
          >
            Оформить заказ
          </button>
          <button
            onClick={() => setIsCartOpen(false)}
            className="w-full mt-3 py-3 rounded-xl bg-white/10 text-white/70 text-sm font-medium hover:bg-white/20 transition-colors"
          >
            Продолжить покупки
          </button>
        </div>
      )}
    </>
  );

  const renderDetailsStep = () => (
    <div className="flex-1 overflow-y-auto p-6">
      <h3 className="text-white text-lg font-['Playfair_Display'] font-semibold mb-4">
        Контактные данные
      </h3>
      
      <div className="space-y-4">
        <div className="relative">
          <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-white/35" size={16} />
          <input
            type="text"
            placeholder="Ваше имя *"
            value={orderDetails.customerName}
            onChange={(e) => updateOrderDetails({ customerName: e.target.value })}
            className="w-full bg-white/5 border border-white/15 rounded-xl py-3 pl-10 pr-4 text-white text-sm outline-none focus:border-[#45C14A] transition-all"
          />
          {orderDetails.customerName && orderDetails.customerName.trim().length < 2 && (
            <p className="text-red-400 text-xs mt-1 ml-1">Имя должно содержать минимум 2 символа</p>
          )}
        </div>
        
        <div className="relative">
          <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-white/35" size={16} />
          <input
            type="tel"
            placeholder="Номер телефона * (7-10 цифр)"
            value={orderDetails.phone}
            onChange={(e) => updateOrderDetails({ phone: e.target.value })}
            className="w-full bg-white/5 border border-white/15 rounded-xl py-3 pl-10 pr-4 text-white text-sm outline-none focus:border-[#45C14A] transition-all"
          />
          {orderDetails.phone && !validatePhone(orderDetails.phone) && (
            <p className="text-red-400 text-xs mt-1 ml-1">
              Номер должен содержать от 7 до 10 цифр
            </p>
          )}
        </div>
        
        <div className="relative">
          <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-white/35" size={16} />
          <input
            type="email"
            placeholder="Email (необязательно)"
            value={orderDetails.email}
            onChange={(e) => updateOrderDetails({ email: e.target.value })}
            className="w-full bg-white/5 border border-white/15 rounded-xl py-3 pl-10 pr-4 text-white text-sm outline-none focus:border-[#45C14A] transition-all"
          />
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => updateOrderDetails({ deliveryMethod: 'pickup' })}
            className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all ${
              orderDetails.deliveryMethod === 'pickup'
                ? 'bg-gradient-to-r from-[#45C14A] to-[#1F6E33] text-white'
                : 'bg-white/10 text-white/60 hover:bg-white/20'
            }`}
          >
            Самовывоз
          </button>
          <button
            onClick={() => updateOrderDetails({ deliveryMethod: 'delivery' })}
            className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all ${
              orderDetails.deliveryMethod === 'delivery'
                ? 'bg-gradient-to-r from-[#45C14A] to-[#1F6E33] text-white'
                : 'bg-white/10 text-white/60 hover:bg-white/20'
            }`}
          >
            Доставка
          </button>
        </div>

        {orderDetails.deliveryMethod === 'delivery' && (
          <div>
            <div className="relative">
              <FiMapPin className="absolute left-3 top-3 text-white/35" size={16} />
              <textarea
                placeholder="Адрес доставки *"
                value={orderDetails.address}
                onChange={(e) => updateOrderDetails({ address: e.target.value })}
                rows={3}
                className="w-full bg-white/5 border border-white/15 rounded-xl py-3 pl-10 pr-4 text-white text-sm outline-none focus:border-[#45C14A] transition-all resize-none"
              />
            </div>
            {orderDetails.address && orderDetails.address.trim().length < 5 && (
              <p className="text-red-400 text-xs mt-1 ml-1">
                Адрес должен содержать минимум 5 символов
              </p>
            )}
            
            <button
              type="button"
              onClick={getCurrentLocation}
              disabled={isLocating}
              className="mt-3 w-full py-2.5 rounded-xl bg-[#45C14A]/10 border border-[#45C14A]/30 text-[#45C14A] text-sm font-medium hover:bg-[#45C14A]/20 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLocating ? (
                <>
                  <div className="w-4 h-4 border-2 border-[#45C14A] border-t-transparent rounded-full animate-spin" />
                  <span>Определение местоположения...</span>
                </>
              ) : (
                <>
                  <FiMap size={16} />
                  <span>Определить мой адрес</span>
                </>
              )}
            </button>
            
            {locationError && (
              <p className="text-red-400 text-xs mt-2 flex items-center gap-1">
                <FiX size={12} />
                {locationError}
              </p>
            )}
            
            <p className="text-white/35 text-xs mt-2">
              * Нажмите на кнопку, чтобы автоматически определить ваш адрес
            </p>
          </div>
        )}

        <div className="relative">
          <textarea
            placeholder="Комментарий к заказу"
            value={orderDetails.comment}
            onChange={(e) => updateOrderDetails({ comment: e.target.value })}
            rows={2}
            className="w-full bg-white/5 border border-white/15 rounded-xl py-3 px-4 text-white text-sm outline-none focus:border-[#45C14A] transition-all resize-none"
          />
        </div>
      </div>

      <div className="flex gap-3 mt-6">
        <button
          onClick={prevStep}
          className="flex-1 py-3 rounded-xl bg-white/10 text-white/70 text-sm font-medium hover:bg-white/20 transition-colors"
        >
          Назад
        </button>
        <button
          onClick={nextStep}
          disabled={!isDetailsFormValid()}
          className={`flex-1 py-3 rounded-xl text-white font-semibold transition-all ${
            isDetailsFormValid()
              ? 'bg-gradient-to-r from-[#45C14A] to-[#1F6E33] hover:shadow-lg hover:-translate-y-0.5'
              : 'bg-white/20 text-white/40 cursor-not-allowed'
          }`}
        >
          Далее
        </button>
      </div>
    </div>
  );

  const renderPaymentStep = () => (
    <div className="flex-1 overflow-y-auto p-6">
      <h3 className="text-white text-lg font-['Playfair_Display'] font-semibold mb-4">
        Способ оплаты
      </h3>
      
      <div className="space-y-3 mb-6">
        <button
          onClick={() => updateOrderDetails({ paymentMethod: 'cash' })}
          className={`w-full p-4 rounded-xl border transition-all ${
            orderDetails.paymentMethod === 'cash'
              ? 'border-[#45C14A] bg-[#45C14A]/10'
              : 'border-white/10 bg-white/5'
          }`}
        >
          <div className="flex items-center gap-3">
            <FiDollarSign size={20} className="text-[#45C14A]" />
            <div className="text-left">
              <div className="text-white text-sm font-semibold">Наличными</div>
              <div className="text-white/40 text-xs">При получении заказа</div>
            </div>
          </div>
        </button>
        
        <button
          onClick={() => updateOrderDetails({ paymentMethod: 'card' })}
          className={`w-full p-4 rounded-xl border transition-all ${
            orderDetails.paymentMethod === 'card'
              ? 'border-[#45C14A] bg-[#45C14A]/10'
              : 'border-white/10 bg-white/5'
          }`}
        >
          <div className="flex items-center gap-3">
            <FiCreditCard size={20} className="text-[#45C14A]" />
            <div className="text-left">
              <div className="text-white text-sm font-semibold">Банковской картой</div>
              <div className="text-white/40 text-xs">При получении заказа</div>
            </div>
          </div>
        </button>
        
        <button
          onClick={() => updateOrderDetails({ paymentMethod: 'online' })}
          className={`w-full p-4 rounded-xl border transition-all ${
            orderDetails.paymentMethod === 'online'
              ? 'border-[#45C14A] bg-[#45C14A]/10'
              : 'border-white/10 bg-white/5'
          }`}
        >
          <div className="flex items-center gap-3">
            <FiSmartphone size={20} className="text-[#45C14A]" />
            <div className="text-left">
              <div className="text-white text-sm font-semibold">Онлайн оплата</div>
              <div className="text-white/40 text-xs">Картой через платежный шлюз</div>
            </div>
          </div>
        </button>
      </div>

      <div className="bg-white/5 rounded-xl p-4 mb-6">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-white/60">Сумма заказа:</span>
          <span className="text-white">{getTotalPrice().toLocaleString()} сомони</span>
        </div>
        {orderDetails.deliveryMethod === 'delivery' && (
          <div className="flex justify-between text-sm mb-2">
            <span className="text-white/60">Доставка:</span>
            <span className="text-white">Бесплатно</span>
          </div>
        )}
        <div className="flex justify-between text-lg font-bold pt-2 border-t border-white/10">
          <span className="text-white">Итого к оплате:</span>
          <span className="text-[#45C14A]">{getTotalPrice().toLocaleString()} сомони</span>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={prevStep}
          className="flex-1 py-3 rounded-xl bg-white/10 text-white/70 text-sm font-medium hover:bg-white/20 transition-colors"
        >
          Назад
        </button>
        <button
          onClick={nextStep}
          className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#45C14A] to-[#1F6E33] text-white font-semibold transition-all hover:shadow-lg hover:-translate-y-0.5"
        >
          Подтвердить
        </button>
      </div>
    </div>
  );

  const renderConfirmationStep = () => (
    <div className="flex-1 overflow-y-auto p-6">
      <h3 className="text-white text-lg font-['Playfair_Display'] font-semibold mb-4">
        Подтверждение заказа
      </h3>
      
      <div className="space-y-4 mb-6">
        <div className="bg-white/5 rounded-xl p-4">
          <h4 className="text-[#45C14A] text-xs font-semibold mb-2">КОНТАКТНЫЕ ДАННЫЕ</h4>
          <p className="text-white text-sm">{orderDetails.customerName}</p>
          <p className="text-white/60 text-sm">{orderDetails.phone}</p>
          {orderDetails.email && <p className="text-white/60 text-sm">{orderDetails.email}</p>}
        </div>
        
        <div className="bg-white/5 rounded-xl p-4">
          <h4 className="text-[#45C14A] text-xs font-semibold mb-2">СПОСОБ ПОЛУЧЕНИЯ</h4>
          <p className="text-white text-sm">
            {orderDetails.deliveryMethod === 'pickup' ? 'Самовывоз из ресторана' : 'Доставка'}
          </p>
          {orderDetails.deliveryMethod === 'delivery' && (
            <p className="text-white/60 text-sm mt-1">{orderDetails.address}</p>
          )}
        </div>
        
        <div className="bg-white/5 rounded-xl p-4">
          <h4 className="text-[#45C14A] text-xs font-semibold mb-2">СПОСОБ ОПЛАТЫ</h4>
          <p className="text-white text-sm">
            {orderDetails.paymentMethod === 'cash' && 'Наличными'}
            {orderDetails.paymentMethod === 'card' && 'Банковской картой'}
            {orderDetails.paymentMethod === 'online' && 'Онлайн оплата'}
          </p>
        </div>
        
        <div className="bg-white/5 rounded-xl p-4">
          <h4 className="text-[#45C14A] text-xs font-semibold mb-2">СОСТАВ ЗАКАЗА</h4>
          {cartItems.map(item => (
            <div key={item.id} className="flex justify-between text-sm py-1">
              <span className="text-white/60">{item.name} x{item.quantity}</span>
              <span className="text-white">{(getNumericPrice(item.price) * item.quantity).toLocaleString()} сомони</span>
            </div>
          ))}
          <div className="flex justify-between text-lg font-bold pt-2 mt-2 border-t border-white/10">
            <span className="text-white">Итого:</span>
            <span className="text-[#45C14A]">{getTotalPrice().toLocaleString()} сомони</span>
          </div>
        </div>
        
        {orderDetails.comment && (
          <div className="bg-white/5 rounded-xl p-4">
            <h4 className="text-[#45C14A] text-xs font-semibold mb-2">КОММЕНТАРИЙ</h4>
            <p className="text-white/60 text-sm">{orderDetails.comment}</p>
          </div>
        )}
      </div>

      <div className="flex gap-3">
        <button
          onClick={prevStep}
          className="flex-1 py-3 rounded-xl bg-white/10 text-white/70 text-sm font-medium hover:bg-white/20 transition-colors"
        >
          Назад
        </button>
        <button
          onClick={handleSubmitOrder}
          disabled={isProcessing}
          className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#45C14A] to-[#1F6E33] text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          {isProcessing ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Оформление...</span>
            </div>
          ) : (
            'Подтвердить заказ'
          )}
        </button>
      </div>
    </div>
  );

  const renderSuccessStep = () => (
    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", damping: 15 }}
        className="w-24 h-24 rounded-full bg-[#45C14A]/20 border-2 border-[#45C14A] flex items-center justify-center mb-6"
      >
        <svg className="w-12 h-12 text-[#45C14A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </motion.div>
      <h3 className="text-white text-2xl font-['Playfair_Display'] font-bold mb-2">
        Заказ оформлен!
      </h3>
      <p className="text-white/60 text-sm mb-2">
        Номер заказа: #{orderId?.slice(-6) || 'XXXX'}
      </p>
      <p className="text-white/40 text-xs">
        Наши менеджеры свяжутся с вами для подтверждения
      </p>
    </div>
  );

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/70 z-[1000]"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-[#0F1113] border-l border-white/10 z-[1001] shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#45C14A] to-[#1F6E33] flex items-center justify-center">
                  <FiShoppingCart size={18} color="white" />
                </div>
                <h2 className="text-white text-xl font-['Playfair_Display'] font-bold">
                  {orderStep === 'cart' && 'Корзина'}
                  {orderStep === 'details' && 'Данные заказа'}
                  {orderStep === 'payment' && 'Оплата'}
                  {orderStep === 'confirmation' && 'Подтверждение'}
                </h2>
              </div>
              <button 
                onClick={() => setIsCartOpen(false)} 
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors"
              >
                <FiX size={18} />
              </button>
            </div>

            {orderSubmitted ? renderSuccessStep() : (
              <>
                {orderStep === 'cart' && renderCartStep()}
                {orderStep === 'details' && renderDetailsStep()}
                {orderStep === 'payment' && renderPaymentStep()}
                {orderStep === 'confirmation' && renderConfirmationStep()}
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}