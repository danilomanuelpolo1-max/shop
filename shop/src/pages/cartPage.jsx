import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/cartContext';
import { AuthContext } from '../context/authContext';
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag, FiLoader } from 'react-icons/fi';
import apiClient from '../api/apiClient';

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    try {
      const orderPayload = {
        userId: user?.id || user?._id,
        products: cart.map(item => ({
          productId: item.id || item._id,
          name: item.name,
          quantity: item.quantity,
          price: item.price,
          image: item.image
        })),
        total: totalPrice
      };
      await apiClient.post('/orders', orderPayload);
      alert('Pedido realizado con éxito');
      clearCart();
      navigate('/orders');
    } catch (error) {
      console.error(error);
      alert('Error al crear el pedido. Intenta nuevamente.');
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto text-center py-16 bg-slate-800/50 backdrop-blur-md rounded-2xl shadow-[0_0_20px_rgba(0,0,0,0.3)] border border-slate-700/50 mt-8">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-slate-900/80 text-cyan-500 mb-6 shadow-[0_0_15px_rgba(34,211,238,0.2)] border border-slate-700/50">
          <FiShoppingBag className="text-4xl" />
        </div>
        <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-400 mb-2">Tu carrito está vacío</h2>
        <p className="text-slate-400 mb-8 font-medium">Parece que aún no has agregado ningún producto.</p>
        <button
          onClick={() => navigate('/shop')}
          className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-fuchsia-500 text-white font-bold rounded-xl hover:from-cyan-400 hover:to-fuchsia-400 transition-all duration-300 shadow-[0_0_15px_rgba(217,70,239,0.3)] hover:shadow-[0_0_20px_rgba(34,211,238,0.5)]"
        >
          Ir a la Tienda
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto mt-4">
      <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-400 mb-6 drop-shadow-md">Carrito de Compras</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Lista de Productos */}
        <div className="flex-1 space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="bg-slate-800/40 backdrop-blur-md p-4 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.2)] border border-slate-700/50 hover:border-cyan-500/30 transition-all flex flex-col sm:flex-row items-center gap-4">
              <div className="w-24 h-24 bg-slate-900/80 rounded-xl flex-shrink-0 overflow-hidden border border-slate-700/50">
                {item.image ? (
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-500 text-xs tracking-wider uppercase font-medium">Sin imagen</div>
                )}
              </div>
              
              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-lg font-bold text-slate-100">{item.name}</h3>
                <p className="text-cyan-400 font-bold mt-1 text-lg">${item.price.toLocaleString('en-US')}</p>
              </div>

              {/* Controles de Cantidad */}
              <div className="flex items-center gap-3 bg-slate-900/50 px-3 py-1.5 rounded-lg border border-slate-700/50 shadow-inner">
                <button 
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="p-1 text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  <FiMinus />
                </button>
                <span className="font-bold text-slate-200 w-6 text-center">{item.quantity}</span>
                <button 
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="p-1 text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  <FiPlus />
                </button>
              </div>

              <div className="text-right ml-4">
                <p className="text-sm text-slate-400 mb-1">Subtotal</p>
                <p className="font-bold text-slate-100 text-lg">${(item.price * item.quantity).toLocaleString('en-US')}</p>
              </div>

              <button 
                onClick={() => removeFromCart(item.id)}
                className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/20 rounded-lg ml-2 transition-colors border border-transparent hover:border-red-500/30"
                title="Eliminar producto"
              >
                <FiTrash2 className="text-xl" />
              </button>
            </div>
          ))}
        </div>

        {/* Resumen del Pedido */}
        <div className="w-full lg:w-80 bg-slate-800/60 backdrop-blur-xl p-6 rounded-2xl shadow-[0_0_30px_rgba(0,0,0,0.5)] border border-slate-700/50 h-fit sticky top-24">
          <h2 className="text-xl font-bold text-slate-100 mb-4">Resumen</h2>
          
          <div className="space-y-3 text-sm text-slate-300 border-b border-slate-700/50 pb-4 mb-4">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-medium text-slate-200">${totalPrice.toLocaleString('en-US')}</span>
            </div>
            <div className="flex justify-between">
              <span>Envío</span>
              <span className="text-cyan-400 font-bold drop-shadow-[0_0_5px_rgba(34,211,238,0.5)]">Gratis</span>
            </div>
          </div>
          
          <div className="flex justify-between items-center mb-6">
            <span className="font-bold text-slate-200">Total</span>
            <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-400">${totalPrice.toLocaleString('en-US')}</span>
          </div>
          
          <button 
            onClick={handleCheckout}
            disabled={isCheckingOut}
            className="w-full flex items-center justify-center bg-gradient-to-r from-cyan-500 to-fuchsia-500 text-white font-bold py-3.5 rounded-xl hover:from-cyan-400 hover:to-fuchsia-400 transition-all shadow-[0_0_20px_rgba(217,70,239,0.3)] hover:shadow-[0_0_25px_rgba(34,211,238,0.5)] disabled:opacity-50 disabled:shadow-none disabled:hover:from-cyan-500 disabled:hover:to-fuchsia-500"
          >
            {isCheckingOut ? <FiLoader className="animate-spin text-xl" /> : 'Realizar Pedido'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;