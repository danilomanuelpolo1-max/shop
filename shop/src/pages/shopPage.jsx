import { useState, useEffect, useContext } from 'react';
import apiClient from '../api/apiClient';
import { FiShoppingCart } from 'react-icons/fi';
import { CartContext } from '../context/cartContext';

const ShopPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Consumimos la API utilizando tu apiClient ya configurado
        const response = await apiClient.get('/products');
        setProducts(response.data);
      } catch (err) {
        setError('Error al cargar el catálogo de productos. Intenta más tarde.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-full min-h-[50vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500 shadow-[0_0_15px_rgba(34,211,238,0.5)]"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-red-500/10 text-red-400 rounded-xl border border-red-500/20 text-center shadow-[0_0_15px_rgba(239,68,68,0.1)]">
        {error}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-400">Catálogo de Productos</h1>
        <p className="text-slate-400 mt-2 text-lg">Descubre nuestra selección de artículos exclusivos.</p>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-12 text-slate-400 bg-slate-800/50 backdrop-blur-md rounded-2xl border border-slate-700/50 shadow-[0_0_15px_rgba(0,0,0,0.2)]">
          No hay productos disponibles en este momento.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product._id || product.id} className="bg-slate-800/40 backdrop-blur-md rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.1)] hover:shadow-[0_0_25px_rgba(34,211,238,0.15)] border border-slate-700/50 hover:border-cyan-500/30 overflow-hidden transition-all duration-500 group flex flex-col relative">
              
              {/* Imagen del producto */}
              <div className="h-56 bg-slate-900/80 flex items-center justify-center overflow-hidden relative border-b border-slate-700/50">
                {product.image ? (
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-1 transition-transform duration-700 opacity-80 group-hover:opacity-100" 
                  />
                ) : (
                  <span className="text-slate-500 font-medium tracking-widest uppercase text-sm">Sin imagen</span>
                )}
                {/* Overlay gradient en la imagen */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60"></div>
              </div>

              {/* Información del producto */}
              <div className="p-6 flex flex-col flex-1 relative z-10">
                <h3 className="text-xl font-bold text-slate-100 line-clamp-1 group-hover:text-cyan-400 transition-colors" title={product.name}>
                  {product.name}
                </h3>
                <p className="text-sm text-slate-400 mt-3 line-clamp-2 flex-1 leading-relaxed">
                  {product.short_description}
                </p>
                
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-400">
                    ${typeof product.price === 'number' ? product.price.toLocaleString('en-US') : product.price}
                  </span>
                  
                  {/* Botón de Agregar al carrito */}
                  <button 
                    onClick={() => addToCart(product)}
                    className="p-3 bg-cyan-500/10 text-cyan-400 rounded-xl hover:bg-gradient-to-r hover:from-cyan-500 hover:to-fuchsia-500 hover:text-white focus:ring-2 focus:ring-cyan-500/50 shadow-[0_0_10px_rgba(34,211,238,0.1)] hover:shadow-[0_0_20px_rgba(217,70,239,0.4)] border border-cyan-500/30 hover:border-transparent transition-all duration-300 transform hover:-translate-y-1"
                    title="Agregar al carrito"
                  >
                    <FiShoppingCart className="text-xl" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ShopPage;