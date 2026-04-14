// hooks/useDataLoader.js
import { useState, useEffect } from 'react';
import { dishesAPI, reviewsAPI, featuresAPI, hoursAPI } from '../lib/supabase';

export function useDataLoader() {
  const [dishes, setDishes] = useState([]);
  const [reviewsData, setReviewsData] = useState([]);
  const [featuresData, setFeaturesData] = useState([]);
  const [hoursData, setHoursData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadAllData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const [dishesList, reviewsList, featuresList, hoursList] = await Promise.allSettled([
          dishesAPI.getAll(),
          reviewsAPI.getAll(),
          featuresAPI.getAll(),
          hoursAPI.getAll()
        ]);
        
        setDishes(dishesList.status === 'fulfilled' ? dishesList.value : []);
        setReviewsData(reviewsList.status === 'fulfilled' ? reviewsList.value : []);
        setFeaturesData(featuresList.status === 'fulfilled' ? featuresList.value : []);
        setHoursData(hoursList.status === 'fulfilled' ? hoursList.value : []);
        
        const errors = [
          dishesList.status === 'rejected' && `Блюда: ${dishesList.reason}`,
          reviewsList.status === 'rejected' && `Отзывы: ${reviewsList.reason}`,
          featuresList.status === 'rejected' && `Преимущества: ${featuresList.reason}`,
          hoursList.status === 'rejected' && `Часы работы: ${hoursList.reason}`,
        ].filter(Boolean);
        
        if (errors.length > 0) {
          console.warn('Some data failed to load:', errors);
        }
      } catch (err) {
        setError(err.message);
        console.error('Data loading error:', err);
      } finally {
        setLoading(false);
      }
    };
    
    loadAllData();
  }, []);

  return { dishes, reviewsData, featuresData, hoursData, loading, error };
}