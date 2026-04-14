import { motion } from 'framer-motion';
import { FeatureCard } from '../ui/FeatureCard';
import { SkeletonGrid } from '../ui/Loader';

const fallbackFeatures = [
  { icon: 'Leaf', title: "Свежие продукты", desc: "Только отборные местные продукты с ферм. Никакой заморозки — только свежее", color: "#45C14A" },
  { icon: 'BookOpen', title: "Семейные рецепты", desc: "Рецепты передаются из поколения в поколение. Вкус детства в каждом блюде", color: "#C9A86A" },
  { icon: 'Home', title: "Уютная атмосфера", desc: "Тёплый интерьер и гостеприимный персонал создают атмосферу домашнего уюта", color: "#45C14A" },
  { icon: 'Heart', title: "Дружелюбный сервис", desc: "Каждый гость — как член нашей семьи. Мы заботимся о каждой детали", color: "#C9A86A" },
  { icon: 'Star', title: "Традиционный вкус", desc: "Аутентичные рецепты без компромиссов. Настоящий вкус восточной кухни", color: "#45C14A" },
  { icon: 'ChefHat', title: "Высококлассная кухня", desc: "Опытные повара с многолетней практикой готовят каждое блюдо с мастерством", color: "#C9A86A" }
];

export function WhyUs({ features, loading }) {
  if (loading) {
    return (
      <section className="bg-[#111614] py-24">
        <div className="max-w-[1280px] mx-auto px-6 md:px-[60px]">
          <div className="text-center mb-16">
            <div className="h-4 w-32 bg-white/10 rounded-full mx-auto mb-4" />
            <div className="h-10 w-80 bg-white/10 rounded-lg mx-auto mb-4" />
            <div className="h-6 w-64 bg-white/10 rounded-lg mx-auto" />
          </div>
          <SkeletonGrid count={6} />
        </div>
      </section>
    );
  }

  const displayFeatures = features.length > 0 ? features : fallbackFeatures;

  return (
    <section className="bg-[#111614] py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(69,193,74,0.04)_0%,transparent_70%)] pointer-events-none" />
      
      <div className="max-w-[1280px] mx-auto px-6 md:px-[60px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#45C14A] text-[11px] font-semibold tracking-[0.25em] uppercase block mb-4">
            Наши преимущества
          </span>
          <h2 className="font-['Playfair_Display'] text-white text-[clamp(28px,4vw,48px)] font-bold mb-4">
            Почему гости выбирают нас
          </h2>
          <p className="text-white/50 text-base font-light max-w-[480px] mx-auto">
            Каждая деталь продумана, чтобы ваш визит стал незабываемым
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayFeatures.map((f, i) => (
            <FeatureCard key={i} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}