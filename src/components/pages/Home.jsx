import { FaRocket, FaFire, FaShieldAlt, FaShippingFast } from 'react-icons/fa';
import ProductsList from './ProductsList'; // Reutilizamos el componente anterior

const Home = () => {
  const categories = [
    { name: 'Electrónica', icon: '💻', color: 'bg-blue-100' },
    { name: 'Hogar', icon: '🏠', color: 'bg-green-100' },
    { name: 'Moda', icon: '👕', color: 'bg-yellow-100' },
    { name: 'Deportes', icon: '⚽', color: 'bg-red-100' },
    { name: 'Libros', icon: '📚', color: 'bg-purple-100' },
  ];

  return (
    <div className="space-y-10">
      {/* --- HERO SECTION --- */}
      <section className="relative bg-blue-700 rounded-3xl p-8 md:p-16 overflow-hidden shadow-xl">
        <div className="relative z-10 max-w-2xl">
          <span className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-wider text-blue-100 uppercase bg-blue-600 rounded-full">
            Ofertas de Verano ☀️
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
            Tecnología que impulsa tu <span className="text-blue-300">futuro.</span>
          </h1>
          <p className="mt-6 text-lg text-blue-100">
            Encuentra los mejores periféricos y componentes con envíos gratis a todo el país.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <button className="px-8 py-3 bg-white text-blue-700 font-bold rounded-xl hover:bg-blue-50 transition-all shadow-lg">
              Comprar Ahora
            </button>
            <button className="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl border border-blue-500 hover:bg-blue-500 transition-all">
              Ver Ofertas
            </button>
          </div>
        </div>
        {/* Decoración abstracta de fondo */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-500 rounded-full opacity-20 blur-3xl"></div>
      </section>

      {/* --- FEATURES BAR --- */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 py-4">
        <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-100">
          <FaShippingFast className="text-blue-500 text-2xl" />
          <div>
            <p className="text-sm font-bold">Envío Gratis</p>
            <p className="text-xs text-gray-500">En compras +$50.000</p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-100">
          <FaShieldAlt className="text-green-500 text-2xl" />
          <div>
            <p className="text-sm font-bold">Pago Seguro</p>
            <p className="text-xs text-gray-500">100% garantizado</p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-100">
          <FaFire className="text-orange-500 text-2xl" />
          <div>
            <p className="text-sm font-bold">Tendencias</p>
            <p className="text-xs text-gray-500">Lo más buscado</p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-100">
          <FaRocket className="text-purple-500 text-2xl" />
          <div>
            <p className="text-sm font-bold">Soporte 24/7</p>
            <p className="text-xs text-gray-500">Estamos para ayudarte</p>
          </div>
        </div>
      </div>

      {/* --- CATEGORIES --- */}
      <section>
        <h3 className="text-xl font-bold text-gray-800 mb-6">Explorar por Categoría</h3>
        <div className="flex flex-wrap gap-4">
          {categories.map((cat, i) => (
            <div 
              key={i} 
              className="flex flex-col items-center justify-center w-28 h-28 bg-white border border-gray-100 rounded-2xl cursor-pointer hover:border-blue-400 hover:shadow-md transition-all group"
            >
              <span className={`text-3xl p-3 rounded-xl ${cat.color} group-hover:scale-110 transition-transform`}>
                {cat.icon}
              </span>
              <span className="mt-2 text-xs font-bold text-gray-600 uppercase">{cat.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* --- PRODUCTS SECTION --- */}
      <ProductsList />

      {/* --- NEWSLETTER / CALL TO ACTION --- */}
      <section className="bg-gray-900 rounded-3xl p-8 md:p-12 text-center text-white">
        <h2 className="text-3xl font-bold">¿Quieres recibir ofertas exclusivas?</h2>
        <p className="text-gray-400 mt-2">Súmate a nuestra comunidad y no te pierdas de nada.</p>
        <div className="mt-8 flex max-w-md mx-auto gap-2">
          <input 
            type="email" 
            placeholder="tu@email.com" 
            className="flex-1 px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 focus:outline-none focus:border-blue-500"
          />
          <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-bold transition-colors">
            Unirme
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;