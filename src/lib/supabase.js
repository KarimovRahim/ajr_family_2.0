// lib/supabase.js - улучшенная версия
import { createClient } from '@supabase/supabase-js';
import { FaLeaf, FaBookOpen, FaHome, FaHeart, FaStar } from 'react-icons/fa';
import { GiChefToque } from 'react-icons/gi';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ Missing Supabase environment variables. Check your .env file.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
  db: {
    schema: 'public',
  },
});

// Простой in-memory кэш для изображений
const imageUrlCache = new Map();

// Helper для получения публичного URL изображений с кэшированием
export const getImageUrl = (bucket, path) => {
  if (!path) return 'https://placehold.co/600x400/1F1F1F/6B7280?text=No+Image';
  if (path.startsWith('http')) return path;
  
  const cacheKey = `${bucket}/${path}`;
  if (imageUrlCache.has(cacheKey)) {
    return imageUrlCache.get(cacheKey);
  }
  
  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  imageUrlCache.set(cacheKey, data.publicUrl);
  return data.publicUrl;
};

// Генерация ID в стиле PocketBase (15 символов)
const generateId = () => {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let id = '';
  for (let i = 0; i < 15; i++) {
    id += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return id;
};

// Универсальная функция для запросов с retry
async function fetchWithRetry(fetchFn, retries = 3, delay = 1000) {
  for (let i = 0; i < retries; i++) {
    try {
      return await fetchFn();
    } catch (error) {
      if (i === retries - 1) throw error;
      console.warn(`⚠️ Retry ${i + 1}/${retries} after error:`, error.message);
      await new Promise(resolve => setTimeout(resolve, delay * (i + 1)));
    }
  }
}

// API для блюд
export const dishesAPI = {
  async getAll() {
    return fetchWithRetry(async () => {
      const { data, error } = await supabase
        .from('dishes')
        .select('*')
        .order('created', { ascending: false });
      
      if (error) throw error;
      
      return data.map(dish => ({
        id: dish.id,
        name: dish.name,
        description: dish.description,
        price: `${dish.price} сомони`,
        tag: dish.tag,
        image: getImageUrl('dishes', dish.image),
        category: dish.category || 'main'
      }));
    }).catch(error => {
      console.error('Error fetching dishes:', error);
      return [];
    });
  }
};

// API для отзывов
export const reviewsAPI = {
  async getAll() {
    return fetchWithRetry(async () => {
      const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .order('created', { ascending: false });
      
      if (error) throw error;
      
      return data.map(review => ({
        id: review.id,
        name: review.name,
        role: review.role,
        text: review.text,
        rating: review.rating,
        avatar: review.avatar || (review.name ? review.name.charAt(0) : 'Г'),
        color: review.color || '#45C14A'
      }));
    }).catch(error => {
      console.error('Error fetching reviews:', error);
      return [];
    });
  }
};

// API для преимуществ
export const featuresAPI = {
  async getAll() {
    return fetchWithRetry(async () => {
      const { data, error } = await supabase
        .from('features')
        .select('*')
        .order('created', { ascending: false });
      
      if (error) throw error;
      
      const iconMap = {
        'Свежие продукты': FaLeaf,
        'Семейные рецепты': FaBookOpen,
        'Уютная атмосфера': FaHome,
        'Дружелюбный сервис': FaHeart,
        'Традиционный вкус': FaStar,
        'Высококлассная кухня': GiChefToque
      };
      
      return data.map(feature => ({
        title: feature.title,
        desc: feature.desc || feature.description,
        color: feature.color || '#45C14A',
        icon: iconMap[feature.title] || FaStar
      }));
    }).catch(error => {
      console.error('Error fetching features:', error);
      return [];
    });
  }
};

// API для часов работы
export const hoursAPI = {
  async getAll() {
    return fetchWithRetry(async () => {
      const { data, error } = await supabase
        .from('working_hours')
        .select('*')
        .order('created', { ascending: false });
      
      if (error) throw error;
      
      return data.map(hour => ({
        day: hour.day,
        time: hour.time
      }));
    }).catch(error => {
      console.error('Error fetching hours:', error);
      return [];
    });
  }
};

// API для заказов
export const ordersAPI = {
  async create(orderData) {
    try {
      // Валидация перед отправкой
      if (!orderData.customer?.customerName || !orderData.customer?.phone) {
        throw new Error('Имя и телефон обязательны');
      }
      
      if (orderData.customer.deliveryMethod === 'delivery' && !orderData.customer.address) {
        throw new Error('Адрес доставки обязателен');
      }
      
      const { data, error } = await supabase
        .from('orders')
        .insert([{
          id: generateId(),
          total_price: orderData.total_price,
          items: orderData.items,
          customer_name: orderData.customer.customerName,
          customer_phone: orderData.customer.phone,
          customer_email: orderData.customer.email || null,
          delivery_address: orderData.customer.address || null,
          delivery_method: orderData.customer.deliveryMethod || 'pickup',
          payment_method: orderData.customer.paymentMethod || 'cash',
          comment: orderData.customer.comment || null,
          status: 'pending'
        }])
        .select()
        .single();
      
      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error creating order:', error);
      return { success: false, error: error.message };
    }
  }
};

// API для бронирований
export const reservationsAPI = {
  async create(reservationData) {
    try {
      // Валидация
      if (!reservationData.name || !reservationData.phone) {
        throw new Error('Имя и телефон обязательны');
      }
      
      if (!reservationData.date || !reservationData.time) {
        throw new Error('Дата и время обязательны');
      }
      
      const { data, error } = await supabase
        .from('reservations')
        .insert([{
          id: generateId(),
          name: reservationData.name,
          phone: reservationData.phone,
          quests: parseInt(reservationData.guests || reservationData.quests) || 2,
          date: reservationData.date,
          time: reservationData.time,
          status: 'pending'
        }])
        .select()
        .single();
      
      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error creating reservation:', error);
      return { success: false, error: error.message };
    }
  }
};

// Экспорт для удобства
export default supabase;