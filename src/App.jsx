import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { Loader } from './components/ui/Loader';
import Layout from './components/layout/Layout';
import ScrollToTop from './components/common/ScrollToTop';

// Lazy loading для страниц
const HomePage = lazy(() => import('./routes/HomePage'));
const MenuPage = lazy(() => import('./routes/MenuPage'));

function App() {
  return (
    <ErrorBoundary>
      <CartProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Layout>
            <Suspense fallback={<Loader fullScreen />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/menu" element={<MenuPage />} />
              </Routes>
            </Suspense>
          </Layout>
        </BrowserRouter>
      </CartProvider>
    </ErrorBoundary>
  );
}

export default App;