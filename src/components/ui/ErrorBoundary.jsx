import { Component } from 'react';
import { motion } from 'framer-motion';
import { FiAlertTriangle, FiRefreshCw } from 'react-icons/fi';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0F1113] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-md"
          >
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center">
              <FiAlertTriangle size={40} className="text-red-500" />
            </div>
            <h1 className="text-white text-2xl font-['Playfair_Display'] font-bold mb-3">
              Что-то пошло не так
            </h1>
            <p className="text-white/60 text-sm mb-6">
              {this.state.error?.message || 'Произошла непредвиденная ошибка. Пожалуйста, попробуйте обновить страницу.'}
            </p>
            <button
              onClick={this.handleReset}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#45C14A] to-[#1F6E33] text-white font-semibold hover:scale-105 transition-all duration-300"
            >
              <FiRefreshCw size={18} />
              Обновить страницу
            </button>
          </motion.div>
        </div>
      );
    }

    return this.props.children;
  }
}