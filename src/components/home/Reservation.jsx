// components/home/Reservation.jsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiPhone, FiUsers, FiCalendar, FiClock, FiCheckCircle } from 'react-icons/fi';
import { reservationsAPI } from '../../lib/supabase';
import { Notification } from '../ui/Notification';

export function Reservation() {
  const [submitted, setSubmitted] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [notification, setNotification] = useState({ show: false, type: 'success', title: '', message: '' });
  const [form, setForm] = useState({ name: "", phone: "", guests: "2", date: "", time: "" });

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const showNotification = (type, title, message) => {
    setNotification({ show: true, type, title, message });
    setTimeout(() => {
      setNotification({ show: false, type: 'success', title: '', message: '' });
    }, 5000);
  };

  const validatePhone = (phone) => {
    // Удаляем все нецифровые символы
    const cleanPhone = phone.replace(/\D/g, '');

    // Проверяем длину (от 7 до 10 цифр)
    if (cleanPhone.length < 7) {
      return { valid: false, message: 'Номер слишком короткий (минимум 7 цифр)' };
    }
    if (cleanPhone.length > 10) {
      return { valid: false, message: 'Номер слишком длинный (максимум 10 цифр)' };
    }

    return { valid: true, cleanPhone };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Проверка заполнения полей
    if (!form.name || !form.phone || !form.date || !form.time) {
      showNotification('warning', 'Не все поля заполнены', 'Пожалуйста, заполните все поля формы');
      return;
    }

    // Валидация имени (минимум 2 символа)
    if (form.name.trim().length < 2) {
      showNotification('warning', 'Некорректное имя', 'Имя должно содержать минимум 2 символа');
      return;
    }

    // Валидация телефона
    const phoneValidation = validatePhone(form.phone);
    if (!phoneValidation.valid) {
      showNotification('warning', 'Некорректный телефон', phoneValidation.message);
      return;
    }

    // Проверка даты (не в прошлом)
    const selectedDate = new Date(form.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      showNotification('warning', 'Некорректная дата', 'Дата бронирования не может быть в прошлом');
      return;
    }

    setIsProcessing(true);

    try {
      const result = await reservationsAPI.create({
        ...form,
        phone: phoneValidation.cleanPhone // Отправляем очищенный номер
      });

      if (result.success) {
        setSubmitted(true);
        showNotification(
          'success',
          'Бронирование подтверждено! 🎉',
          `${form.name}, ждём вас ${new Date(form.date).toLocaleDateString('ru-RU')} в ${form.time}. Наши менеджеры свяжутся с вами.`
        );
        setTimeout(() => {
          setSubmitted(false);
          setForm({ name: "", phone: "", guests: "2", date: "", time: "" });
        }, 5000);
      } else {
        throw new Error(result.error);
      }
    } catch (error) {
      showNotification(
        'error',
        'Ошибка бронирования',
        'Не удалось забронировать стол. Пожалуйста, попробуйте позже или позвоните нам.'
      );
    } finally {
      setIsProcessing(false);
    }
  };

  // Форматирование телефона при вводе
  const handlePhoneChange = (e) => {
    let value = e.target.value;

    // Оставляем только цифры, пробелы, скобки, дефисы и плюс
    value = value.replace(/[^\d\s+()-]/g, '');

    setForm(prev => ({ ...prev, phone: value }));
  };

  return (
    <section id="reservation" className="bg-[#0F1113] py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(69,193,74,0.08)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-[800px] mx-auto px-6 md:px-[60px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-[#45C14A] text-[11px] font-semibold tracking-[0.25em] uppercase block mb-4">
            Бронирование
          </span>
          <h2 className="font-['Playfair_Display'] text-white text-[clamp(28px,4vw,48px)] font-bold mb-4">
            Забронируйте ваш стол
          </h2>
          <p className="text-white/50 text-base font-light">
            Гарантируем тёплый приём и лучший стол для вас и вашей семьи
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-sm shadow-2xl"
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8"
            >
              <div className="w-20 h-20 rounded-full bg-[#45C14A]/25 border-2 border-[#45C14A] flex items-center justify-center mx-auto mb-6">
                <FiCheckCircle size={36} color="#45C14A" />
              </div>
              <h3 className="font-['Playfair_Display'] text-white text-3xl font-bold mb-3">
                Бронирование подтверждено!
              </h3>
              <p className="text-white/60 text-sm leading-relaxed mb-8">
                Мы свяжемся с вами в течение 15 минут для подтверждения.<br />
                Ждём вас, {form.name}!
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setForm({ name: "", phone: "", guests: "2", date: "", time: "" });
                }}
                className="bg-transparent text-[#45C14A] border border-[#45C14A] rounded-full px-7 py-3 text-sm font-semibold hover:bg-[#45C14A] hover:text-white transition-all duration-300"
              >
                Новое бронирование
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                <div className="relative">
                  <FiUser size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/35" />
                  <input
                    type="text"
                    name="name"
                    placeholder="Ваше имя"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-white/5 border border-white/15 rounded-xl py-3.5 pl-11 pr-4 text-white text-sm outline-none focus:border-[#45C14A] focus:bg-[#45C14A]/5 transition-all"
                  />
                </div>

                <div className="relative">
                  <FiPhone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/35" />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Номер телефона"
                    value={form.phone}
                    onChange={handlePhoneChange}
                    required
                    className="w-full bg-white/5 border border-white/15 rounded-xl py-3.5 pl-11 pr-4 text-white text-sm outline-none focus:border-[#45C14A] focus:bg-[#45C14A]/5 transition-all"
                  />
                </div>

                <div className="relative">
                  <FiUsers size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/35 z-10" />
                  <select
                    name="guests"
                    value={form.guests}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/15 rounded-xl py-3.5 pl-11 pr-4 text-white text-sm outline-none focus:border-[#45C14A] appearance-none cursor-pointer"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20].map((n) => (
                      <option key={n} value={n} className="bg-[#1a1c1f]">
                        {n} {n === 1 ? "гость" : n < 5 ? "гостя" : "гостей"}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="relative">
                  <FiCalendar size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/35" />
                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    required
                    min={new Date().toISOString().split("T")[0]}
                    className="w-full bg-white/5 border border-white/15 rounded-xl py-3.5 pl-11 pr-4 text-white text-sm outline-none focus:border-[#45C14A] focus:bg-[#45C14A]/5 transition-all [color-scheme:dark]"
                  />
                </div>

                <div className="relative md:col-span-2">
                  <FiClock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/35" />
                  <select
                    name="time"
                    value={form.time}
                    onChange={handleChange}
                    required
                    className="w-full bg-white/5 border border-white/15 rounded-xl py-3.5 pl-11 pr-4 text-white text-sm outline-none focus:border-[#45C14A] appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-[#1a1c1f]">Выберите время</option>
                    {["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00", "23:00"].map((t) => (
                      <option key={t} value={t} className="bg-[#1a1c1f]">{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#45C14A] to-[#1F6E33] text-white font-semibold shadow-lg shadow-[#45C14A]/30 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isProcessing ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Бронирование...</span>
                  </div>
                ) : (
                  'Забронировать стол'
                )}
              </button>

              <p className="text-white/35 text-xs text-center mt-4">
                Мы перезвоним в течение 15 минут для подтверждения бронирования
              </p>
            </form>
          )}
        </motion.div>
      </div>

      <Notification
        isOpen={notification.show}
        onClose={() => setNotification({ show: false, type: 'success', title: '', message: '' })}
        type={notification.type}
        title={notification.title}
        message={notification.message}
      />
    </section>
  );
}