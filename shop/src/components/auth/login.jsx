import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../../context/authContext';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({ email: '', password: '' });
  const [apiError, setApiError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  // Asignacion de valores
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: '' });
  };

  // Validacion de campos
  const handleBlur = (e) => {
    const { name, value } = e.target;
    let newErrors = { ...errors };

    if (name === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value) {
        newErrors.email = 'El correo es requerido';
      } else if (!emailRegex.test(value)) {
        newErrors.email = 'Formato de correo invalido';
      }
    }

    if (name === 'password') {
      if (!value) {
        newErrors.password = 'La contraseña es requerida';
      }
    }

    setErrors(newErrors);
  };

  // Alternar visibilidad de contraseña
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  // Procesamiento del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');

    if (!formData.email || !formData.password || errors.email || errors.password) {
      setApiError('Por favor complete todos los campos correctamente');
      return;
    }

    const result = await login(formData.email, formData.password);
    
    if (result.success) {
      if (result.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/shop');
      }
    } else {
      setApiError(result.error);
    }
  };

  return (
    <div className="flex min-h-screen bg-transparent font-sans">
      
      {/* Lado Izquierdo: Formulario */}
      <div className="flex flex-col justify-center items-center w-full lg:w-1/2 p-6 sm:p-12 relative z-10">
        <div className="w-full max-w-md bg-slate-800/60 backdrop-blur-xl p-10 rounded-[2rem] shadow-[0_0_40px_rgba(0,0,0,0.5)] border border-slate-700/50">
          
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-400">Bienvenido de nuevo</h2>
            <p className="text-slate-400 mt-2 text-sm font-medium">Ingresa a tu cuenta para continuar explorando</p>
          </div>
          
          {apiError && (
            <div className="mb-6 p-4 text-sm text-red-400 bg-red-500/10 rounded-xl border border-red-500/20 text-center shadow-[0_0_15px_rgba(239,68,68,0.1)]">
              {apiError}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            
            {/* Campo Correo */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-1 ml-1">
                Correo Electrónico
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FiMail className={`text-lg transition-colors duration-300 ${errors.email ? 'text-red-400' : 'text-slate-500 group-focus-within:text-cyan-400'}`} />
                </div>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`block w-full pl-11 pr-4 py-3.5 bg-slate-900/50 border rounded-2xl text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:bg-slate-900/80 transition-all duration-300 shadow-inner ${
                    errors.email 
                      ? 'border-red-500/50 focus:ring-red-500/20 focus:border-red-500' 
                      : 'border-slate-700/50 focus:ring-cyan-500/30 focus:border-cyan-500/50'
                  }`}
                  placeholder="tu@correo.com"
                />
              </div>
              {errors.email && <p className="mt-1 ml-1 text-xs text-red-500 font-medium">{errors.email}</p>}
            </div>

            {/* Campo Contraseña */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-300 mb-1 ml-1">
                Contraseña
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FiLock className={`text-lg transition-colors duration-300 ${errors.password ? 'text-red-400' : 'text-slate-500 group-focus-within:text-cyan-400'}`} />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`block w-full pl-11 pr-12 py-3.5 bg-slate-900/50 border rounded-2xl text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:bg-slate-900/80 transition-all duration-300 shadow-inner ${
                    errors.password 
                      ? 'border-red-500/50 focus:ring-red-500/20 focus:border-red-500' 
                      : 'border-slate-700/50 focus:ring-cyan-500/30 focus:border-cyan-500/50'
                  }`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-500 hover:text-cyan-400 transition-colors"
                >
                  {showPassword ? <FiEyeOff className="text-lg" /> : <FiEye className="text-lg" />}
                </button>
              </div>
              {errors.password && <p className="mt-1 ml-1 text-xs text-red-500 font-medium">{errors.password}</p>}
            </div>

            {/* Boton Submit */}
            <button
              type="submit"
              className="w-full mt-4 py-3.5 px-4 text-white font-bold bg-gradient-to-r from-cyan-500 to-fuchsia-500 rounded-2xl hover:from-cyan-400 hover:to-fuchsia-400 focus:outline-none focus:ring-4 focus:ring-cyan-500/40 transform active:scale-[0.98] transition-all duration-300 shadow-[0_0_20px_rgba(217,70,239,0.3)] hover:shadow-[0_0_25px_rgba(34,211,238,0.5)]"
            >
              Ingresar
            </button>
          </form>

          {/* Enlace de Registro */}
          <div className="mt-8 text-center text-sm text-slate-400">
            ¿No tienes una cuenta?{' '}
            <Link to="/register" className="font-bold text-cyan-400 hover:text-cyan-300 drop-shadow-[0_0_5px_rgba(34,211,238,0.3)] transition-colors">
              Crea una cuenta aquí
            </Link>
          </div>

        </div>
      </div>

      {/* Lado Derecho: Branding (Oculto en moviles) */}
      <div className="hidden lg:flex w-1/2 bg-slate-800/30 border-l border-slate-700/50 backdrop-blur-sm relative overflow-hidden items-center justify-center rounded-l-[3rem] shadow-inner">
        
        {/* Elementos decorativos de fondo */}
        <div className="absolute top-0 left-0 w-full h-full bg-cyan-500 opacity-10 filter blur-[100px] rounded-full transform -translate-x-1/2 -translate-y-1/2 scale-150"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-fuchsia-600 opacity-10 filter blur-[80px] rounded-full transform translate-x-1/3 translate-y-1/3"></div>
        
        <div className="relative z-10 p-12 text-center text-slate-200 max-w-lg">
          <div className="w-24 h-24 bg-slate-900/80 backdrop-blur-xl rounded-3xl mx-auto mb-8 flex items-center justify-center shadow-[0_0_25px_rgba(34,211,238,0.2)] border border-slate-700/50 transform rotate-12 hover:rotate-0 transition-transform duration-500">
            <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-400 transform -rotate-12 group-hover:rotate-0">Shop</span>
          </div>
          <h1 className="text-5xl font-black tracking-tight mb-4 text-white drop-shadow-lg">
            La mejor experiencia de compra
          </h1>
          <p className="text-lg font-medium text-slate-300 leading-relaxed drop-shadow-md">
            Descubre productos increíbles con una interfaz diseñada pensando en ti. Todo lo que necesitas, a un clic de distancia.
          </p>
        </div>

      </div>

    </div>
  );
};

export default Login;