import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiUser, FiMail, FiLock, FiArrowLeft, FiAlertCircle } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Register = () => {
  const { register } = useAuth();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!username || !email || !password || !confirmPassword) {
      setErrorMsg('Please enter all fields');
      return;
    }

    if (username.length < 3) {
      setErrorMsg('Username must be at least 3 characters');
      return;
    }

    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match');
      return;
    }

    setLoading(true);
    const result = await register(username, email, password);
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

      {/* Left side: Image block */}
      <div className="hidden lg:block lg:w-1/2 relative bg-forest overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1200&fit=crop"
          alt="Visual design sketches"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/40 to-transparent z-10" />
        
        {/* Quote */}
        <div className="absolute inset-0 flex flex-col justify-end p-16 z-20 text-oatmilk space-y-4 max-w-xl">
          <blockquote className="font-serif text-3xl font-medium leading-relaxed italic">
            "We do not create in isolation. Every paragraph is a conversation, every tag a connection."
          </blockquote>
          <div>
            <cite className="not-italic text-sm font-semibold tracking-wide text-peony block font-poppins">— Elena Rostova</cite>
            <span className="text-xs text-oatmilk/50 block font-poppins">Lead Editor, BloomInk</span>
          </div>
        </div>
      </div>

      {/* Right side: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 md:p-16">
        <motion.div
          initial={{ opacity: 0, x: 30 }}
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
            <h2 className="font-serif text-3xl font-bold text-forest tracking-tight pt-2">Join the Canvas</h2>
            <p className="text-forest/60 text-sm">Register a new profile to write and engage with stories.</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {errorMsg && (
              <div className="p-4 bg-clay/10 border border-clay/20 text-clay text-sm rounded-2xl flex items-center gap-2.5">
                <FiAlertCircle className="flex-shrink-0" size={16} />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-forest/70 pl-1">Writer Username</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="elena_r"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-2xl bg-peony/10 border border-peony/20 text-sm focus:outline-none focus:border-clay/50 focus:bg-white transition-all duration-300"
                  required
                />
                <FiUser className="absolute left-4 top-4 text-forest/40" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-forest/70 pl-1">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  placeholder="elena@bloom.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-2xl bg-peony/10 border border-peony/20 text-sm focus:outline-none focus:border-clay/50 focus:bg-white transition-all duration-300"
                  required
                />
                <FiMail className="absolute left-4 top-4 text-forest/40" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-forest/70 pl-1">Choose Password</label>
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

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-forest/70 pl-1">Confirm Password</label>
              <div className="relative">
                <input
                  type="password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-2xl bg-peony/10 border border-peony/20 text-sm focus:outline-none focus:border-clay/50 focus:bg-white transition-all duration-300"
                  required
                />
                <FiLock className="absolute left-4 top-4 text-forest/40" />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 mt-2 rounded-2xl bg-clay text-oatmilk text-sm font-semibold hover:bg-forest transition-colors duration-300 shadow-md flex items-center justify-center gap-2"
            >
              {loading ? 'Creating Account...' : 'Register Account'}
            </button>
          </form>

          {/* Redirect link */}
          <div className="text-center text-sm text-forest/60 pt-4 border-t border-peony/20">
            Already registered?{' '}
            <Link to="/login" className="text-clay font-semibold hover:underline">
              Log in instead
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;
