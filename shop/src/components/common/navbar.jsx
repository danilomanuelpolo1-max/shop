import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/authContext';
import { CartContext } from '../../context/cartContext';
import { FiShoppingCart, FiSearch } from 'react-icons/fi'; 

const Navbar = ({ toggleMobileSidebar }) => {
  const { user } = useContext(AuthContext);
  const role = user?.role;
  const { totalItems } = useContext(CartContext);

  return (
    <nav className="bg-slate-900/60 backdrop-blur-xl sticky top-0 z-30 border-b border-slate-700/50 shadow-[0_4px_30px_rgba(0,0,0,0.1)] h-16 flex-shrink-0">
      <div className="flex items-center justify-between h-full px-4 sm:px-6 lg:px-8">
        
        {/* Lado Izquierdo: Botón Móvil */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <button 
            onClick={toggleMobileSidebar}
            className="md:hidden flex items-center justify-center p-1 -ml-1 rounded-lg hover:bg-slate-800/80 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-colors"
            title="Abrir menú"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-fuchsia-500 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-[0_0_15px_rgba(34,211,238,0.5)] transform -rotate-6 transition-transform hover:scale-105">
              S
            </div>
          </button>
          <h2 className="text-slate-100 font-semibold text-lg tracking-tight truncate bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-fuchsia-300">
            {role === 'admin' ? 'Panel de Administrador' : 'Catálogo de Productos'}
          </h2>
        </div>

        {/* Centro: Barra de Búsqueda */}
        <div className="hidden sm:flex justify-center flex-1 px-4">
          <div className="relative w-full max-w-md group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiSearch className="text-slate-400 group-focus-within:text-cyan-400 transition-colors" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2 border border-slate-700/50 rounded-full leading-5 bg-slate-800/50 text-slate-100 placeholder-slate-400 focus:outline-none focus:bg-slate-800 focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all sm:text-sm shadow-inner"
              placeholder="Buscar..."
            />
          </div>
        </div>

        {/* Lado Derecho */}
        <div className="flex items-center gap-4 flex-1 justify-end">
          {/* El icono siempre se muestra para el cliente */}
          {role === 'cliente' && (
            <Link 
              to="/cart" 
              className="relative p-2 rounded-full text-slate-300 hover:bg-slate-800 hover:text-cyan-400 hover:shadow-[0_0_15px_rgba(34,211,238,0.2)] transition-all duration-300"
              title="Ir al carrito"
            >
              <FiShoppingCart className="text-2xl" />
              
              {/* El contador solo se muestra si hay productos (totalItems > 0) */}
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 -mt-1 -mr-1 flex h-5 w-5 items-center justify-center rounded-full bg-fuchsia-500 text-[10px] font-bold text-white shadow-[0_0_10px_rgba(217,70,239,0.8)] ring-2 ring-slate-900">
                  {totalItems}
                </span>
              )}
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;