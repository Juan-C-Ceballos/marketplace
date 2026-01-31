import { FaPlus, FaStar, FaRegHeart } from 'react-icons/fa';

const products = [
  { id: 1, name: 'Teclado Mecánico RGB', price: 45000, category: 'Periféricos', img: 'https://via.placeholder.com/300' },
  { id: 2, name: 'Monitor 24" 144Hz', price: 120000, category: 'Monitores', img: 'https://via.placeholder.com/300' },
  { id: 3, name: 'Mouse Gaming Inalámbrico', price: 25000, category: 'Periféricos', img: 'https://via.placeholder.com/300' },
  { id: 4, name: 'Silla Ergonómica Pro', price: 85000, category: 'Muebles', img: 'https://via.placeholder.com/300' },
];

const ProductsList = () => {
  return (
    <section>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Productos Destacados</h2>
        <button className="text-blue-600 hover:underline font-medium">Ver todos</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
            <div className="relative">
              <img src={product.img} alt={product.name} className="w-full h-48 object-cover" />
              <button className="absolute top-3 right-3 p-2 bg-white/80 rounded-full text-gray-600 hover:text-red-500 transition-colors">
                <FaRegHeart />
              </button>
            </div>
            
            <div className="p-4">
              <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">{product.category}</span>
              <h3 className="text-lg font-bold text-gray-900 mt-1 truncate">{product.name}</h3>
              
              <div className="flex items-center mt-2 text-yellow-400 text-sm">
                <FaStar /> <FaStar /> <FaStar /> <FaStar /> <span className="text-gray-400 ml-2">(12)</span>
              </div>

              <div className="flex justify-between items-center mt-4">
                <span className="text-xl font-bold text-gray-900">${product.price.toLocaleString('es-AR')}</span>
                <button className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors">
                  <FaPlus />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductsList;