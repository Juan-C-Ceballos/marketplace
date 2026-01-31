import { FaTimes, FaTrash, FaMinus, FaPlus, FaShoppingCart } from 'react-icons/fa';

const ShopCart = ({ isOpen, setIsOpen }) => {
  // Datos de ejemplo para visualizar el diseño
  const cartItems = [
    { id: 1, name: 'Teclado Mecánico RGB', price: 45000, quantity: 1, img: 'https://via.placeholder.com/80' },
    { id: 3, name: 'Mouse Gaming Inalámbrico', price: 25000, quantity: 2, img: 'https://via.placeholder.com/80' },
  ];

  const total = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <>
      {/* Overlay: Fondo oscuro cuando el carrito está abierto */}
      <div 
        className={`fixed inset-0 bg-black/50 z-[60] transition-opacity duration-300 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
        onClick={() => setIsOpen(false)}
      />

      {/* Panel del Carrito */}
      <div className={`fixed top-0 right-0 z-[70] h-screen w-full max-w-md bg-white shadow-2xl transition-transform duration-300 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <FaShoppingCart className="text-blue-600" /> Mi Carrito
          </h2>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors"
          >
            <FaTimes size={20} />
          </button>
        </div>

        {/* Lista de Productos */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 h-[calc(100vh-280px)]">
          {cartItems.length > 0 ? (
            cartItems.map((item) => (
              <div key={item.id} className="flex gap-4">
                <img src={item.img} alt={item.name} className="w-20 h-20 object-cover rounded-lg border" />
                <div className="flex-1">
                  <div className="flex justify-between">
                    <h3 className="font-semibold text-gray-900 leading-tight">{item.name}</h3>
                    <button className="text-gray-400 hover:text-red-500 transition-colors">
                      <FaTrash size={14} />
                    </button>
                  </div>
                  <p className="text-sm text-blue-600 font-bold mt-1">${item.price.toLocaleString('es-AR')}</p>
                  
                  {/* Selector de cantidad */}
                  <div className="flex items-center gap-3 mt-3">
                    <div className="flex items-center border border-gray-200 rounded-lg">
                      <button className="p-1 px-2 hover:bg-gray-50 text-gray-600"><FaMinus size={10} /></button>
                      <span className="text-sm font-medium px-2">{item.quantity}</span>
                      <button className="p-1 px-2 hover:bg-gray-50 text-gray-600"><FaPlus size={10} /></button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-gray-500">
              <FaShoppingCart size={48} className="mb-4 opacity-20" />
              <p>Tu carrito está vacío</p>
            </div>
          )}
        </div>

        {/* Footer del Carrito */}
        <div className="absolute bottom-0 w-full p-6 border-t bg-gray-50 space-y-4">
          <div className="flex justify-between text-lg font-bold text-gray-900">
            <span>Total:</span>
            <span>${total.toLocaleString('es-AR')}</span>
          </div>
          <p className="text-xs text-gray-500 text-center">Impuestos y envío calculados al finalizar la compra.</p>
          <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg active:scale-95">
            Finalizar Compra
          </button>
          <button 
            onClick={() => setIsOpen(false)}
            className="w-full text-sm text-gray-500 font-medium hover:underline"
          >
            Continuar comprando
          </button>
        </div>
      </div>
    </>
  );
};

export default ShopCart;