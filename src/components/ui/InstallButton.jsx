// components/ui/InstallButton.jsx (с lucide-react)
import { useState, useEffect } from 'react';
import { Download, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const InstallButton = () => {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showButton, setShowButton] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Проверяем, установлено ли уже приложение
    const isAppInstalled = window.matchMedia('(display-mode: standalone)').matches 
      || window.navigator.standalone 
      || document.referrer.includes('android-app://');
    setIsInstalled(isAppInstalled);

    // Слушаем событие beforeinstallprompt
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowButton(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // Слушаем успешную установку
    const handleAppInstalled = () => {
      setDeferredPrompt(null);
      setShowButton(false);
      setIsInstalled(true);
      console.log('PWA успешно установлено');
    };

    window.addEventListener('appinstalled', handleAppInstalled);

    // Проверяем изменение режима отображения
    const handleDisplayModeChange = (e) => {
      if (e.matches) {
        setIsInstalled(true);
        setShowButton(false);
      }
    };

    const displayModeQuery = window.matchMedia('(display-mode: standalone)');
    displayModeQuery.addEventListener('change', handleDisplayModeChange);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
      displayModeQuery.removeEventListener('change', handleDisplayModeChange);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();

    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === 'accepted') {
      console.log('Пользователь установил приложение');
      setShowButton(false);
    } else {
      console.log('Пользователь отказался от установки');
    }

    setDeferredPrompt(null);
  };

  const handleClose = (e) => {
    e.stopPropagation();
    setIsVisible(false);
  };

  // Не показываем кнопку если:
  // - приложение уже установлено
  // - браузер не поддерживает PWA
  // - пользователь закрыл кнопку
  if (isInstalled || !showButton || !isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: -10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: -10 }}
        transition={{ duration: 0.3 }}
        className="relative flex items-center"
      >
        <motion.button
          onClick={handleInstall}
          className="group flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#45C14A] to-[#1F6E33] text-white text-xs font-medium shadow-lg shadow-[#45C14A]/30 hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
        >
          {/* Анимированная иконка скачивания */}
          <motion.div
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Download className="w-3.5 h-3.5" />
          </motion.div>

          <span className="hidden sm:inline">Установить</span>
        </motion.button>

        {/* Кнопка закрытия */}
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          onClick={handleClose}
          className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-gray-700 hover:bg-gray-600 text-white flex items-center justify-center shadow-md transition-colors"
        >
          <X className="w-2.5 h-2.5" />
        </motion.button>
      </motion.div>
    </AnimatePresence>
  );
};

export { InstallButton };