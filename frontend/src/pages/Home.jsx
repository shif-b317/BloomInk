import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import API from '../services/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Carousel from '../components/Carousel';
import BlogCard from '../components/BlogCard';
import { CardSkeleton } from '../components/LoadingSkeleton';
import { FiArrowRight, FiBookOpen, FiStar, FiMail } from 'react-icons/fi';

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  
  const location = useLocation();

  // Load search/category from URL query parameters (e.g. from navbar redirects)
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const searchParam = params.get('search');
    const categoryParam = params.get('category');
    
    if (searchParam !== null) setSearch(searchParam);
    if (categoryParam !== null) setCategory(categoryParam);
  }, [location.search]);

  const fetchBlogs = async () => {
    setLoading(true);
    try {
      let url = '/blogs';
      const params = [];
      if (search) params.push(`search=${encodeURIComponent(search)}`);
      if (category && category !== 'All') params.push(`category=${encodeURIComponent(category)}`);
      
      if (params.length > 0) {
        url += `?${params.join('&')}`;
      }
      
      const { data } = await API.get(url);
      setBlogs(data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching blogs:', err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, [search, category]);

  const handleLikeToggle = (blogId, updatedLikes) => {
    setBlogs((prev) =>
      prev.map((blog) => (blog._id === blogId ? { ...blog, likes: updatedLikes } : blog))
    );
  };

  const handleSearch = (query) => {
    setSearch(query);
  };

  const handleCategorySelect = (cat) => {
    setCategory(cat);
  };

  return (
    <div className="min-h-screen bg-oatmilk flex flex-col">
      {/* Navbar */}
      <Navbar
        onSearch={handleSearch}
        selectedCategory={category}
        onSelectCategory={handleCategorySelect}
      />

      {/* Hero / Spotlight Section */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        {/* Editorial Greeting Header */}
        {!search && category === 'All' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center bg-[#F3ECE0] rounded-[32px] p-6 sm:p-10 border border-peony/20">
            <div className="lg:col-span-2 space-y-4">
              <span className="text-xs font-semibold tracking-widest text-clay uppercase font-poppins">Welcome to BloomInk</span>
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-forest font-bold leading-tight">
                Where stories bloom <br className="hidden sm:inline" />
                and ideas find their rhythm.
              </h1>
              <p className="text-forest/70 max-w-xl text-sm sm:text-base leading-relaxed font-poppins">
                Explore an elegant selection of articles covering interior designs, mindful practices, minimal interfaces, and travel journals. Log in to publish your own digital canvas.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="#latest-posts"
                  className="px-6 py-2.5 rounded-full bg-clay text-oatmilk text-sm font-semibold hover:bg-forest transition-colors shadow-sm flex items-center gap-2"
                >
                  Explore Articles <FiArrowRight />
                </a>
              </div>
            </div>
            
            {/* Newsletter overlay in Hero */}
            <div className="bg-white p-6 rounded-3xl border border-peony/25 shadow-sm space-y-4 font-poppins">
              <div className="w-10 h-10 rounded-full bg-peony/30 flex items-center justify-center text-clay">
                <FiMail size={18} />
              </div>
              <h3 className="font-serif text-lg font-bold text-forest">The Bloom Newsletter</h3>
              <p className="text-xs text-forest/60 leading-relaxed">
                Join our digital circle of 5,000+ readers. Get curated weekly inspiration.
              </p>
              <form onSubmit={(e) => { e.preventDefault(); alert('Thank you for subscribing!'); }} className="space-y-2">
                <input
                  type="email"
                  placeholder="name@email.com"
                  className="w-full px-3 py-2 rounded-xl bg-peony/10 border border-peony/20 text-xs focus:outline-none"
                  required
                />
                <button
                  type="submit"
                  className="w-full py-2 rounded-xl bg-forest text-oatmilk text-xs font-semibold hover:bg-clay transition-colors"
                >
                  Join Circle
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Carousel / Featured Posts slider */}
        {!search && category === 'All' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <FiStar className="text-clay fill-clay" size={16} />
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-forest">Spotlight & Editorial Picks</h2>
            </div>
            <Carousel blogs={blogs} />
          </div>
        )}

        {/* Categories bar for mobile/desktop shortcuts */}
        <div className="flex flex-wrap gap-2 py-2 border-y border-peony/20">
          <span className="text-sm font-semibold text-forest/50 self-center mr-3 font-poppins">Filter:</span>
          {['All', 'Lifestyle', 'Design', 'Technology', 'Mindfulness', 'Travel', 'Art'].map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategorySelect(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold font-poppins transition-all duration-300 ${
                category === cat
                  ? 'bg-clay text-oatmilk shadow-sm'
                  : 'bg-white text-forest border border-peony/20 hover:bg-peony/15'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Main Grid: Articles + Sidebar */}
        <div id="latest-posts" className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4">
          {/* Grid Cards list */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="font-serif text-2xl font-bold text-forest">
              {search ? `Search results for "${search}"` : `${category} Articles`}
            </h2>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[1, 2, 4].map((n) => (
                  <CardSkeleton key={n} />
                ))}
              </div>
            ) : blogs.length === 0 ? (
              <div className="bg-white border border-peony/20 rounded-[24px] p-10 text-center space-y-4">
                <FiBookOpen size={40} className="mx-auto text-coastal" />
                <h3 className="font-serif text-lg font-bold text-forest">No articles found</h3>
                <p className="text-sm text-forest/60 max-w-md mx-auto font-poppins">
                  We couldn't find any articles matching your filters. Try adjusting your search query or selecting a different category.
                </p>
                <button
                  onClick={() => { setSearch(''); setCategory('All'); }}
                  className="px-5 py-1.5 bg-clay text-oatmilk text-xs font-semibold rounded-full hover:bg-forest"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {blogs.map((blog) => (
                  <BlogCard key={blog._id} blog={blog} onLikeToggle={handleLikeToggle} />
                ))}
              </div>
            )}
          </div>

          {/* Right sidebar */}
          <div className="space-y-8 lg:pl-4">
            {/* Author Spotlight */}
            <div className="bg-white p-6 rounded-[28px] border border-peony/20 shadow-[0_4px_20px_-4px_rgba(78,90,70,0.04)] font-poppins space-y-4">
              <div className="flex items-center gap-1.5 border-b border-peony/10 pb-3">
                <FiStar className="text-clay fill-clay" size={15} />
                <h3 className="font-serif text-md font-bold text-forest">Author Spotlight</h3>
              </div>
              <div className="text-center space-y-3.5">
                <img
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=256&h=256&fit=crop"
                  alt="Spotlight Author"
                  className="w-20 h-20 rounded-full object-cover mx-auto border-2 border-peony shadow-sm"
                />
                <div>
                  <h4 className="font-serif font-bold text-forest">Elena Rostova</h4>
                  <p className="text-xs text-forest/50">Lead Editor & Designer</p>
                </div>
                <p className="text-xs text-forest/75 leading-relaxed italic">
                  "I believe writing is a form of spatial architecture. We build rooms with paragraphs and paths with sentences. Welcome to my creative sanctuary."
                </p>
                <button
                  onClick={() => setSearch('Elena Rostova')}
                  className="px-4 py-1.5 rounded-full bg-peony/20 text-forest text-xs font-semibold hover:bg-peony transition-all"
                >
                  Read Her Work
                </button>
              </div>
            </div>

            {/* Popular Topics Section */}
            <div className="bg-white p-6 rounded-[28px] border border-peony/20 shadow-[0_4px_20px_-4px_rgba(78,90,70,0.04)] font-poppins space-y-4">
              <h3 className="font-serif text-md font-bold text-forest border-b border-peony/10 pb-3">Trending Topics</h3>
              <div className="flex flex-wrap gap-2">
                {['#slowliving', '#minimalism', '#visualdiary', '#nordicdesign', '#copenhagenguide', '#creativecoding'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => handleSearch(tag.replace('#', ''))}
                    className="px-3 py-1.5 rounded-full bg-peony/10 border border-peony/10 text-xs text-forest/70 hover:bg-peony/20 transition-all font-medium"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;
