import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import ShopCart from '../common/ShopCart';

const MainLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false); // Nuevo estado

  return (
    <div className="antialiased bg-gray-50">
      <Navbar 
        setSidebarOpen={setSidebarOpen} 
        setCartOpen={setCartOpen} // Pasar función al Navbar
      />
      
      <Sidebar isOpen={sidebarOpen} />
      
      {/* Renderizar el Carrito */}
      <ShopCart isOpen={cartOpen} setIsOpen={setCartOpen} />

      <main className="p-4 lg:ml-64 h-auto pt-20">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;