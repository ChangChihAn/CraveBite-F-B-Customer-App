import React, { useState } from 'react';
import { ViewState, Product, CartItem, User } from './types';
import { CURRENT_USER } from './mockData';
import { Layout } from './components/Layout';
import { Home } from './screens/Home';
import { Menu } from './screens/Menu';
import { Cart } from './screens/Cart';
import { Profile } from './screens/Profile';
import { Login } from './screens/Login';
import { Register } from './screens/Register';
import { CreateOrder } from './screens/CreateOrder';
import { ProductDetail } from './screens/ProductDetail';
import { OrderDetail } from './screens/OrderDetail';
import { OrderHistory } from './screens/OrderHistory';

const App: React.FC = () => {
  // Start at Login screen for the flow
  const [activeView, setActiveView] = useState<ViewState>('login');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Add Item to Cart
  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, quantity, cartId: Math.random().toString(36).substr(2, 9) }];
    });
  };

  // Event handler for Add button on cards (defaults to 1 qty)
  const handleQuickAdd = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation(); // Prevent opening detail view
    handleAddToCart(product, 1);
  };

  // Update Cart Quantity
  const handleUpdateQuantity = (cartId: string, delta: number) => {
    setCartItems(prev => {
      return prev.map(item => {
        if (item.cartId === cartId) {
          return { ...item, quantity: Math.max(0, item.quantity + delta) };
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
  };

  // Auth flow handlers
  const handleLogin = () => setActiveView('home');
  const handleLogout = () => setActiveView('login');

  const renderContent = () => {
    switch (activeView) {
      case 'login':
        return <Login onLogin={handleLogin} onNavigateToRegister={() => setActiveView('register')} />;
      case 'register':
        return <Register onRegister={handleLogin} onNavigateToLogin={() => setActiveView('login')} />;
      case 'create-order':
        return <CreateOrder onBack={() => setActiveView('home')} onSubmit={() => setActiveView('home')} />;
      case 'order-history':
        return <OrderHistory onBack={() => setActiveView('profile')} onOrderClick={() => setActiveView('order-detail')} />;
      case 'order-detail':
        return <OrderDetail onBack={() => setActiveView('order-history')} />;
      case 'home':
        return <Home 
                  user={CURRENT_USER} 
                  onProductClick={handleProductClick} 
                  onAddToCart={handleQuickAdd} 
                  onNavigateToCreateOrder={() => setActiveView('create-order')}
               />;
      case 'menu':
        return <Menu onProductClick={handleProductClick} onAddToCart={handleQuickAdd} />;
      case 'cart':
        return <Cart items={cartItems} onUpdateQuantity={handleUpdateQuantity} onCheckout={() => alert('Proceed to Payment mock')} />;
      case 'profile':
        return <Profile user={CURRENT_USER} onNavigateToOrderHistory={() => setActiveView('order-history')} />;
      default:
        return <Home user={CURRENT_USER} onProductClick={handleProductClick} onAddToCart={handleQuickAdd} />;
    }
  };

  // Check if current view is an auth screen
  const isAuthScreen = activeView === 'login' || activeView === 'register';
  // Full screen mode for sub-screens (no bottom nav)
  const isFullScreen = activeView === 'create-order' || activeView === 'order-detail' || activeView === 'order-history';

  return (
    <>
      {isAuthScreen || isFullScreen ? (
        // Auth Layout (No bottom nav)
        <div className="bg-white min-h-screen">
          {renderContent()}
        </div>
      ) : (
        // Main App Layout
        <Layout 
          activeView={activeView} 
          onChangeView={setActiveView}
          cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        >
          {renderContent()}
        </Layout>
      )}

      {/* Product Detail Modal Overlay */}
      {selectedProduct && !isAuthScreen && !isFullScreen && (
        <ProductDetail 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
          onAddToCart={handleAddToCart}
        />
      )}
    </>
  );
};

export default App;