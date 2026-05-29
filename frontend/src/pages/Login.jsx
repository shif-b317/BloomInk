import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMail, FiLock, FiArrowLeft, FiAlertCircle } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Login = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    
    if (!email || !password) {
      setErrorMsg('Please enter all fields');
      return;
    }

    setLoading(true);
    const result = await login(email, password);
    setLoading(false);

    if (result.success) {
      navigate('/dashboard');
    } else {
      setErrorMsg(result.message);
    }
  };

  return (
    <div className="min-h-screen bg-oatmilk flex items-stretch">
      {/* Back button */}
      <Link
        to="/"
        className="absolute top-6 left-6 z-50 flex items-center gap-2 text-forest/70 hover:text-forest text-sm font-medium font-poppins bg-white/60 backdrop-blur px-4 py-2 rounded-full border border-peony/20 shadow-sm"
      >
        <FiArrowLeft /> Back to home
      </Link>

      {/* Left side: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 md:p-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md space-y-8 font-poppins"
        >
          {/* Header */}
          <div className="space-y-3">
            <Link to="/" className="inline-flex items-center gap-2 font-serif text-3xl font-bold text-forest">
              <span className="w-8 h-8 rounded-full bg-peony flex items-center justify-center text-clay font-bold text-lg font-serif">B</span>
              BloomInk
            </Link>
            <h2 className="font-serif text-3xl font-bold text-forest tracking-tight pt-2">Welcome Back</h2>
            <p className="text-forest/60 text-sm">Enter your credentials to access your writing dashboard.</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {errorMsg && (
              <div className="p-4 bg-clay/10 border border-clay/20 text-clay text-sm rounded-2xl flex items-center gap-2.5">
                <FiAlertCircle className="flex-shrink-0" size={16} />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-forest/70 pl-1">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  placeholder="hello@writer.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-2xl bg-peony/10 border border-peony/20 text-sm focus:outline-none focus:border-clay/50 focus:bg-white transition-all duration-300"
                  required
                />
                <FiMail className="absolute left-4 top-4 text-forest/40" />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center px-1">
                <label className="text-xs font-semibold text-forest/70">Password</label>
                <button
                  type="button"
                  onClick={() => alert('Password reset demo: Password reset link sent if connected.')}
                  className="text-xs text-clay hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-2xl bg-peony/10 border border-peony/20 text-sm focus:outline-none focus:border-clay/50 focus:bg-white transition-all duration-300"
                  required
                />
                <FiLock className="absolute left-4 top-4 text-forest/40" />
              </div>
            </div>

            {/* Remember me check */}
            <div className="flex items-center justify-between pl-1">
              <label className="flex items-center gap-2 text-sm text-forest/70 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={() => setRememberMe(!rememberMe)}
                  className="rounded text-clay focus:ring-clay border-peony/40 w-4 h-4"
                />
                <span>Remember me</span>
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-2xl bg-clay text-oatmilk text-sm font-semibold hover:bg-forest transition-colors duration-300 shadow-md flex items-center justify-center gap-2"
            >
              {loading ? 'Logging in...' : 'Log In'}
            </button>
          </form>

          {/* Redirect link */}
          <div className="text-center text-sm text-forest/60 pt-4 border-t border-peony/20">
            New to BloomInk?{' '}
            <Link to="/register" className="text-clay font-semibold hover:underline">
              Create an account
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Right side: Image block */}
      <div className="hidden lg:block lg:w-1/2 relative bg-forest overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=1200&fit=crop"
          alt="Coffee and writing workspace"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/40 to-transparent z-10" />
        
        {/* Quote */}
        <div className="absolute inset-0 flex flex-col justify-end p-16 z-20 text-oatmilk space-y-4 max-w-xl">
          <blockquote className="font-serif text-3xl font-medium leading-relaxed italic">
            "To write is to write the self. It is a slow, structural act of giving color to silence."
          </blockquote>
          <div>
            <cite className="not-italic text-sm font-semibold tracking-wide text-peony block font-poppins">— Julian Vane</cite>
            <span className="text-xs text-oatmilk/50 block font-poppins">Co-founder, BloomInk</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
