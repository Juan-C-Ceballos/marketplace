import { FaUserEdit, FaBox, FaMapMarkerAlt, FaCreditCard, FaSignOutAlt } from 'react-icons/fa';

const UserProfile = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
        {/* Header del Perfil */}
        <div className="h-32 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
        <div className="px-6 pb-6">
          <div className="relative flex justify-between items-end -mt-12">
            <div className="p-1 bg-white rounded-full">
              <img 
                className="w-24 h-24 rounded-full border-4 border-white object-cover" 
                src="https://via.placeholder.com/150" 
                alt="User Avatar" 
              />
            </div>
            <button className="mb-2 flex items-center gap-2 bg-white border border-gray-300 px-4 py-2 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
              <FaUserEdit /> Editar Perfil
            </button>
          </div>

          <div className="mt-4">
            <h2 className="text-2xl font-bold text-gray-900">Juan Cruz Ceballos</h2>
            <p className="text-gray-500 italic">Junior Developer @ Nespon Solutions</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100">
              <div className="p-3 bg-blue-100 text-blue-600 rounded-lg"><FaBox /></div>
              <div>
                <p className="text-xs text-gray-500 font-bold uppercase">Mis Compras</p>
                <p className="text-lg font-bold text-gray-900">12 pedidos</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100">
              <div className="p-3 bg-green-100 text-green-600 rounded-lg"><FaMapMarkerAlt /></div>
              <div>
                <p className="text-xs text-gray-500 font-bold uppercase">Ubicación</p>
                <p className="text-lg font-bold text-gray-900">Córdoba, AR</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100">
              <div className="p-3 bg-purple-100 text-purple-600 rounded-lg"><FaCreditCard /></div>
              <div>
                <p className="text-xs text-gray-500 font-bold uppercase">Billetera</p>
                <p className="text-lg font-bold text-gray-900">$4.500 ARS</p>
              </div>
            </div>
          </div>

          <hr className="my-8 border-gray-100" />

          <div className="space-y-3">
            <button className="w-full flex items-center justify-between p-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors group">
              <span className="flex items-center gap-3"><FaBox className="text-gray-400 group-hover:text-blue-500" /> Historial de transacciones</span>
              <span className="text-gray-300">→</span>
            </button>
            <button className="w-full flex items-center justify-between p-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors group">
              <span className="flex items-center gap-3"><FaSignOutAlt /> Cerrar Sesión</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;