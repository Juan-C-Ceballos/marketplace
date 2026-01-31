import { FaSearch, FaShoppingCart, FaUserCircle, FaBars } from 'react-icons/fa';
import { Link } from 'react-router-dom'; // Importante importar Link
import ShopCart from '../common/ShopCart';

const Navbar = ({ setSidebarOpen, setCartOpen }) => {
    return (
        <nav className="fixed top-0 z-50 w-full bg-white border-b border-gray-200 px-4 py-2.5">
            <div className="flex justify-between items-center">
                <div className="flex items-center">
                    <button
                        onClick={() => setSidebarOpen(prev => !prev)}
                        className="p-2 mr-2 text-gray-600 rounded cursor-pointer lg:hidden hover:text-gray-900 hover:bg-gray-100"
                    >
                        <FaBars size={20} />
                    </button>

                    {/* Navegación al Home mediante el logo */}
                    <Link to="/" className="flex items-center">
                        <span className="self-center text-2xl font-semibold whitespace-nowrap text-blue-600">
                            NexusMarket
                        </span>
                    </Link>
                </div>

                <div className="hidden md:flex flex-1 justify-center px-10">
                    <div className="relative w-full max-w-lg">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                            <FaSearch className="text-gray-500" />
                        </div>
                        <input
                            type="text"
                            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 p-2"
                            placeholder="Busca productos, marcas y más..."
                        />
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <button
                        onClick={() => setCartOpen(true)}
                        className="p-2 text-gray-500 hover:bg-gray-100 rounded-full relative"
                    >
                        <FaShoppingCart size={22} />
                        {/* Badge de cantidad (opcional) */}
                        <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold px-1.5 rounded-full">
                            3
                        </span>
                    </button>

                    {/* Navegación al Perfil de Usuario */}
                    <Link
                        to="/profile"
                        className="flex items-center text-gray-500 hover:text-blue-600 transition-colors"
                        title="Mi Perfil"
                    >
                        <FaUserCircle size={28} />
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;