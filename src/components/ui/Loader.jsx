import { motion } from 'framer-motion';

export function Loader({ fullScreen = false, size = 'md' }) {
  const sizes = {
    sm: 'w-6 h-6',
    md: 'w-10 h-10',
    lg: 'w-16 h-16',
  };

  const Spinner = () => (
    <div className={`${sizes[size]} border-2 border-[#45C14A] border-t-transparent rounded-full animate-spin`} />
  );

  if (fullScreen) {
    return (
      <div className="min-h-screen bg-[#0F1113] flex items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-12">
      <Spinner />
    </div>
  );
}

export function SkeletonDishCard() {
  return (
    <div className="animate-pulse bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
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
  );
}

export function SkeletonGrid({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array(count).fill().map((_, i) => (
        <SkeletonDishCard key={i} />
      ))}
    </div>
  );
}