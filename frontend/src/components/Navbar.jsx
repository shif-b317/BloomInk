import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiEdit, FiUser, FiLogOut, FiMenu, FiX, FiBookmark, FiFolder } from 'react-icons/fi';

const categories = ['All', 'Lifestyle', 'Design', 'Technology', 'Mindfulness', 'Travel', 'Art'];

const Navbar = ({ onSearch, selectedCategory, onSelectCategory }) => {
  const { user, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const dropdownRef = useRef(null);

  useEffect(() => {
    // Close dropdown on click outside
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchVal);
    } else {
      navigate(`/?search=${encodeURIComponent(searchVal)}`);
    }
  };

  const handleCategoryClick = (cat) => {
    if (onSelectCategory) {
      onSelectCategory(cat);
    } else {
      navigate(`/?category=${encodeURIComponent(cat)}`);
    }
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-oatmilk/80 border-b border-peony/30 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <Link to="/" className="font-serif text-2xl font-bold text-forest tracking-tight flex items-center gap-2 hover:opacity-85 transition-opacity">
              <span className="w-8 h-8 rounded-full bg-peony flex items-center justify-center text-clay font-bold text-lg font-serif">B</span>
              BloomInk
            </Link>
            
            {/* Desktop Navigation Links */}
            <div className="hidden md:flex space-x-1">
              {categories.slice(0, 5).map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryClick(cat)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    (selectedCategory === cat || (cat === 'All' && !selectedCategory && location.pathname === '/'))
                      ? 'bg-peony text-forest shadow-sm'
                      : 'text-forest/70 hover:text-forest hover:bg-peony/20'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Search and User Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Search form */}
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                placeholder="Search articles..."
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                className="w-48 lg:w-64 pl-10 pr-4 py-1.5 rounded-full bg-peony/10 border border-peony/20 text-sm text-forest placeholder-forest/40 focus:outline-none focus:border-clay/50 focus:bg-oatmilk transition-all duration-300"
              />
              <FiSearch className="absolute left-3.5 top-2.5 text-forest/40" />
            </form>

            {/* Write CTA */}
            {user && (
              <Link
                to="/write"
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-clay text-oatmilk text-sm font-medium hover:bg-forest shadow-sm hover:shadow-md transition-all duration-300"
              >
                <FiEdit size={14} /> Write
              </Link>
            )}

            {/* Profile Dropdown */}
            {user ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 focus:outline-none"
                >
                  <img
                    src={user.avatar}
                    alt={user.username}
                    className="w-8 h-8 rounded-full object-cover border border-peony"
                  />
                </button>

                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 mt-2.5 w-56 rounded-2xl bg-oatmilk border border-peony/40 shadow-xl py-2 z-50 text-forest"
                    >
                      <div className="px-4 py-2 border-b border-peony/20">
                        <p className="font-semibold text-sm truncate">{user.username}</p>
                        <p className="text-xs text-forest/60 truncate">{user.email}</p>
                      </div>
                      
                      <Link
                        to="/dashboard"
                        className="flex items-center gap-2.5 px-4 py-2 text-sm hover:bg-peony/20 transition-colors"
                        onClick={() => setDropdownOpen(false)}
                      >
                        <FiFolder size={16} className="text-coastal" /> Dashboard
                      </Link>
                      
                      <Link
                        to="/profile"
                        className="flex items-center gap-2.5 px-4 py-2 text-sm hover:bg-peony/20 transition-colors"
                        onClick={() => setDropdownOpen(false)}
                      >
                        <FiUser size={16} className="text-coastal" /> Profile Settings
                      </Link>

                      <Link
                        to="/dashboard?tab=bookmarks"
                        className="flex items-center gap-2.5 px-4 py-2 text-sm hover:bg-peony/20 transition-colors"
                        onClick={() => setDropdownOpen(false)}
                      >
                        <FiBookmark size={16} className="text-coastal" /> Saved Posts
                      </Link>

                      <hr className="border-peony/20 my-1" />

                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-2.5 w-full text-left px-4 py-2 text-sm text-clay hover:bg-peony/10 transition-colors"
                      >
                        <FiLogOut size={16} /> Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  to="/login"
                  className="px-4 py-1.5 text-sm font-medium text-forest hover:text-clay transition-colors"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-1.5 text-sm font-medium bg-peony text-forest rounded-full hover:bg-clay hover:text-oatmilk shadow-sm transition-all duration-300"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu trigger */}
          <div className="md:hidden flex items-center gap-3">
            {user && (
              <Link
                to="/write"
                className="w-8 h-8 rounded-full bg-clay text-oatmilk flex items-center justify-center shadow-sm"
              >
                <FiEdit size={14} />
              </Link>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-forest focus:outline-none p-1"
            >
              {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-peony/20 bg-oatmilk/95 backdrop-blur-md px-4 pt-2 pb-6 space-y-4"
          >
            {/* Search form in mobile */}
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                placeholder="Search articles..."
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-full bg-peony/10 border border-peony/20 text-sm text-forest"
              />
              <FiSearch className="absolute left-3.5 top-3 text-forest/40" />
            </form>

            {/* Categories */}
            <div className="space-y-1">
              <p className="text-xs font-semibold tracking-wider text-forest/40 uppercase px-2 mb-1.5">Categories</p>
              <div className="grid grid-cols-3 gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => handleCategoryClick(cat)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium text-center transition-all ${
                      (selectedCategory === cat || (cat === 'All' && !selectedCategory && location.pathname === '/'))
                        ? 'bg-peony text-forest shadow-sm'
                        : 'bg-peony/10 text-forest/70 hover:bg-peony/20'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* User details / Authentication */}
            <div className="pt-4 border-t border-peony/20">
              {user ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-3 px-2">
                    <img
                      src={user.avatar}
                      alt={user.username}
                      className="w-10 h-10 rounded-full object-cover border border-peony"
                    />
                    <div>
                      <p className="font-semibold text-sm">{user.username}</p>
                      <p className="text-xs text-forest/60">{user.email}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      to="/dashboard"
                      className="flex items-center justify-center gap-2 py-2 rounded-xl bg-peony/10 text-sm font-medium hover:bg-peony/20"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <FiFolder size={14} /> Dashboard
                    </Link>
                    <Link
                      to="/profile"
                      className="flex items-center justify-center gap-2 py-2 rounded-xl bg-peony/10 text-sm font-medium hover:bg-peony/20"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <FiUser size={14} /> Profile
                    </Link>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center justify-center gap-2 w-full py-2 rounded-xl bg-clay/10 text-clay text-sm font-medium"
                  >
                    <FiLogOut size={14} /> Logout
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <Link
                    to="/login"
                    className="flex-1 text-center py-2 text-sm font-medium border border-peony/40 rounded-full hover:bg-peony/10"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Log In
                  </Link>
                  <Link
                    to="/register"
                    className="flex-1 text-center py-2 text-sm font-medium bg-peony text-forest rounded-full hover:bg-clay hover:text-oatmilk shadow-sm"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
