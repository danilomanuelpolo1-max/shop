import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import apiClient from '../../api/apiClient';
import { FiMail, FiLock, FiEye, FiEyeOff, FiUser, FiPhone, FiMapPin } from 'react-icons/fi';

const Register = () => {
  // Estado inicial requerido por el documento
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    address: ''
  });
  
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    address: ''
  });
  
  const [apiError, setApiError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  const navigate = useNavigate();

  // Asignacion de valores
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: '' });
  };

  // Validacion de campos en tiempo real al perder el foco
  const handleBlur = (e) => {
    const { name, value } = e.target;
    let newErrors = { ...errors };

    switch (name) {
      case 'name':
        if (!value.trim()) newErrors.name = 'El nombre es requerido';
        break;
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!value) {
          newErrors.email = 'El correo es requerido';
        } else if (!emailRegex.test(value)) {
          newErrors.email = 'Formato de correo invalido';
        }
        break;
      case 'password':
        if (!value) {
          newErrors.password = 'La contraseña es requerida';
        } else if (value.length < 6) {
          newErrors.password = 'Minimo 6 caracteres';
        }
        break;
      case 'phone':
        if (!value.trim()) newErrors.phone = 'El telefono es requerido';
        break;
      case 'address':
        if (!value.trim()) newErrors.address = 'La direccion es requerida';
        break;
      default:
        break;
    }

    setErrors(newErrors);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  // Procesamiento del formulario y conexion a la API
  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');

    // Validacion general antes de enviar
    const hasEmptyFields = Object.values(formData).some(val => val === '');
    const hasErrors = Object.values(errors).some(val => val !== '');

    if (hasEmptyFields || hasErrors) {
      setApiError('Por favor complete todos los campos correctamente');
      return;
    }

    try {
      // Consumo del endpoint de registro de cliente
      await apiClient.post('/auth/register', formData);
      navigate('/login');
    } catch (error) {
      setApiError(error.response?.data?.message || 'Error al registrar el usuario');
    }
  };

  return (
    <div className="flex min-h-screen bg-transparent font-sans">
      
      {/* Lado Izquierdo: Branding (Oculto en moviles, ahora del lado opuesto) */}
      <div className="hidden lg:flex w-1/2 bg-slate-800/30 border-r border-slate-700/50 backdrop-blur-sm relative overflow-hidden items-center justify-center rounded-r-[3rem] shadow-inner">
        
        {/* Elementos decorativos de fondo */}
        <div className="absolute top-0 right-0 w-full h-full bg-fuchsia-500 opacity-10 filter blur-[100px] rounded-full transform translate-x-1/2 -translate-y-1/2 scale-150"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-600 opacity-10 filter blur-[80px] rounded-full transform -translate-x-1/3 translate-y-1/3"></div>
        
        <div className="relative z-10 p-12 text-center text-slate-200 max-w-lg">
          <div className="w-24 h-24 bg-slate-900/80 backdrop-blur-xl rounded-3xl mx-auto mb-8 flex items-center justify-center shadow-[0_0_25px_rgba(217,70,239,0.2)] border border-slate-700/50 transform -rotate-12 hover:rotate-0 transition-transform duration-500">
            <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-cyan-400 transform rotate-12 group-hover:rotate-0">Shop</span>
          </div>
          <h1 className="text-5xl font-black tracking-tight mb-4 text-white drop-shadow-lg">
            Únete a nuestra comunidad
          </h1>
          <p className="text-lg font-medium text-slate-300 leading-relaxed drop-shadow-md">
            Crea tu cuenta en segundos y empieza a disfrutar de beneficios exclusivos y las mejores ofertas.
          </p>
        </div>
      </div>

      {/* Lado Derecho: Formulario de Registro */}
      <div className="flex flex-col justify-center items-center w-full lg:w-1/2 p-6 sm:p-1 relative z-10">
        <div className="w-full max-w-md bg-slate-800/60 backdrop-blur-xl p-10 rounded-[2rem] shadow-[0_0_40px_rgba(0,0,0,0.5)] border border-slate-700/50 my-8">
          
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-cyan-400">Crear Cuenta</h2>
            <p className="text-slate-400 mt-2 text-sm font-medium">Completa tus datos para registrarte</p>
          </div>
          
          {apiError && (
            <div className="mb-6 p-4 text-sm text-red-400 bg-red-500/10 rounded-xl border border-red-500/20 text-center shadow-[0_0_15px_rgba(239,68,68,0.1)]">
              {apiError}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            
            {/* Campo Nombre */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-1 ml-1">
                Nombre Completo
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FiUser className={`text-lg transition-colors duration-300 ${errors.name ? 'text-red-400' : 'text-slate-500 group-focus-within:text-fuchsia-400'}`} />
                </div>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`block w-full pl-11 pr-4 py-3 bg-slate-900/50 border rounded-2xl text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:bg-slate-900/80 transition-all duration-300 shadow-inner ${
                    errors.name ? 'border-red-500/50 focus:ring-red-500/20 focus:border-red-500' : 'border-slate-700/50 focus:ring-fuchsia-500/30 focus:border-fuchsia-500/50'
                  }`}
                  placeholder="Juan Perez"
                />
              </div>
              {errors.name && <p className="mt-1 ml-1 text-xs text-red-500 font-medium">{errors.name}</p>}
            </div>

            {/* Campo Correo */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-1 ml-1">
                Correo Electrónico
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FiMail className={`text-lg transition-colors duration-300 ${errors.email ? 'text-red-400' : 'text-slate-500 group-focus-within:text-fuchsia-400'}`} />
                </div>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`block w-full pl-11 pr-4 py-3 bg-slate-900/50 border rounded-2xl text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:bg-slate-900/80 transition-all duration-300 shadow-inner ${
                    errors.email ? 'border-red-500/50 focus:ring-red-500/20 focus:border-red-500' : 'border-slate-700/50 focus:ring-fuchsia-500/30 focus:border-fuchsia-500/50'
                  }`}
                  placeholder="tu@correo.com"
                />
              </div>
              {errors.email && <p className="mt-1 ml-1 text-xs text-red-500 font-medium">{errors.email}</p>}
            </div>

            {/* Campo Teléfono */}
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-slate-300 mb-1 ml-1">
                Teléfono
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FiPhone className={`text-lg transition-colors duration-300 ${errors.phone ? 'text-red-400' : 'text-slate-500 group-focus-within:text-fuchsia-400'}`} />
                </div>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`block w-full pl-11 pr-4 py-3 bg-slate-900/50 border rounded-2xl text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:bg-slate-900/80 transition-all duration-300 shadow-inner ${
                    errors.phone ? 'border-red-500/50 focus:ring-red-500/20 focus:border-red-500' : 'border-slate-700/50 focus:ring-fuchsia-500/30 focus:border-fuchsia-500/50'
                  }`}
                  placeholder="300 000 0000"
                />
              </div>
              {errors.phone && <p className="mt-1 ml-1 text-xs text-red-500 font-medium">{errors.phone}</p>}
            </div>

            {/* Campo Dirección */}
            <div>
              <label htmlFor="address" className="block text-sm font-medium text-slate-300 mb-1 ml-1">
                Dirección
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FiMapPin className={`text-lg transition-colors duration-300 ${errors.address ? 'text-red-400' : 'text-slate-500 group-focus-within:text-fuchsia-400'}`} />
                </div>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`block w-full pl-11 pr-4 py-3 bg-slate-900/50 border rounded-2xl text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:bg-slate-900/80 transition-all duration-300 shadow-inner ${
                    errors.address ? 'border-red-500/50 focus:ring-red-500/20 focus:border-red-500' : 'border-slate-700/50 focus:ring-fuchsia-500/30 focus:border-fuchsia-500/50'
                  }`}
                  placeholder="Calle Principal 123"
                />
              </div>
              {errors.address && <p className="mt-1 ml-1 text-xs text-red-500 font-medium">{errors.address}</p>}
            </div>

            {/* Campo Contraseña */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-300 mb-1 ml-1">
                Contraseña
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FiLock className={`text-lg transition-colors duration-300 ${errors.password ? 'text-red-400' : 'text-slate-500 group-focus-within:text-fuchsia-400'}`} />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`block w-full pl-11 pr-12 py-3 bg-slate-900/50 border rounded-2xl text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:bg-slate-900/80 transition-all duration-300 shadow-inner ${
                    errors.password ? 'border-red-500/50 focus:ring-red-500/20 focus:border-red-500' : 'border-slate-700/50 focus:ring-fuchsia-500/30 focus:border-fuchsia-500/50'
                  }`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-500 hover:text-fuchsia-400 transition-colors"
                >
                  {showPassword ? <FiEyeOff className="text-lg" /> : <FiEye className="text-lg" />}
                </button>
              </div>
              {errors.password && <p className="mt-1 ml-1 text-xs text-red-500 font-medium">{errors.password}</p>}
            </div>

            {/* Boton Submit */}
            <button
              type="submit"
              className="w-full mt-6 py-3.5 px-4 text-white font-bold bg-gradient-to-r from-fuchsia-500 to-cyan-500 rounded-2xl hover:from-fuchsia-400 hover:to-cyan-400 focus:outline-none focus:ring-4 focus:ring-fuchsia-500/40 transform active:scale-[0.98] transition-all duration-300 shadow-[0_0_20px_rgba(217,70,239,0.3)] hover:shadow-[0_0_25px_rgba(34,211,238,0.5)]"
            >
              Registrarse
            </button>
          </form>

          {/* Enlace de Login */}
          <div className="mt-6 text-center text-sm text-slate-400">
            ¿Ya tienes una cuenta?{' '}
            <Link to="/login" className="font-bold text-fuchsia-400 hover:text-fuchsia-300 drop-shadow-[0_0_5px_rgba(217,70,239,0.3)] transition-colors">
              Inicia sesión aquí
            </Link>
          </div>

        </div>
      </div>

    </div>
  );
};

export default Register;