import { Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import ProductDetails from './pages/ProductDetails';

export default function App() {
  return (
    <CartProvider>
      <Routes>
        {/* Redirect base root URL to first product by default */}
        <Route path="/" element={<Navigate to="/product/1" replace />} />
        
        {/* Product details URL path pattern */}
        <Route path="/product/:id" element={<ProductDetails />} />
        
        {/* Fallback route for 404 URL matching */}
        <Route path="*" element={<Navigate to="/product/1" replace />} />
      </Routes>
    </CartProvider>
  );
}
