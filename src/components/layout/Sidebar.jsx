import { FaHome, FaTag, FaHeart, FaHistory, FaCog } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';

const Sidebar = ({ isOpen }) => {
  const menuItems = [
    { name: 'Inicio', icon: <FaHome />, path: '/' },
    { name: 'Productos', icon: <FaTag />, path: '/products' }, // Cambié Categorías por Productos para que coincida con tu ruta
    { name: 'Favoritos', icon: <FaHeart />, path: '/favorites' },
    { name: 'Historial', icon: <FaHistory />, path: '/history' },
    { name: 'Configuración', icon: <FaCog />, path: '/settings' },
  ];

  return (
    <aside className={`fixed top-0 left-0 z-40 w-64 h-screen pt-20 transition-transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} bg-white border-r border-gray-200 lg:translate-x-0`}>
      <div className="h-full px-3 pb-4 overflow-y-auto bg-white">
        <ul className="space-y-2 font-medium">
          {menuItems.map((item, index) => (
            <li key={index}>
              <NavLink 
                to={item.path} 
                className={({ isActive }) => 
                  `flex items-center p-2 rounded-lg group transition-colors ${
                    isActive 
                    ? 'bg-blue-50 text-blue-600' 
                    : 'text-gray-900 hover:bg-gray-100 hover:text-blue-600'
                  }`
                }
              >
                <span className="text-xl">{item.icon}</span>
                <span className="ml-3">{item.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;