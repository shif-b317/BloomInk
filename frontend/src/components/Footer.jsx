import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiInstagram, FiTwitter, FiGithub, FiMail, FiHeart } from 'react-icons/fi';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-forest text-oatmilk pt-16 pb-8 border-t border-peony/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-oatmilk/10">
          
          {/* Brand and Description */}
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="font-serif text-3xl font-bold tracking-tight text-oatmilk flex items-center gap-2">
              <span className="w-9 h-9 rounded-full bg-peony flex items-center justify-center text-clay font-bold text-lg font-serif">B</span>
              BloomInk
            </Link>
            <p className="text-oatmilk/70 text-sm max-w-sm leading-relaxed font-poppins">
              BloomInk is a digital canvas where ideas, designs, and lifestyles bloom. Exploring the intersection of creativity, writing, and editorial aesthetics.
            </p>
            <div className="flex items-center gap-3.5 pt-2">
              <a href="#" className="w-8 h-8 rounded-full bg-oatmilk/10 flex items-center justify-center text-oatmilk hover:bg-peony hover:text-forest transition-colors duration-300">
                <FiInstagram size={16} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-oatmilk/10 flex items-center justify-center text-oatmilk hover:bg-peony hover:text-forest transition-colors duration-300">
                <FiTwitter size={16} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-oatmilk/10 flex items-center justify-center text-oatmilk hover:bg-peony hover:text-forest transition-colors duration-300">
                <FiGithub size={16} />
              </a>
              <a href="mailto:hello@bloomink.com" className="w-8 h-8 rounded-full bg-oatmilk/10 flex items-center justify-center text-oatmilk hover:bg-peony hover:text-forest transition-colors duration-300">
                <FiMail size={16} />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-semibold tracking-wide text-peony">Explore</h4>
            <ul className="space-y-2 text-sm text-oatmilk/70 font-poppins">
              <li><Link to="/?category=Lifestyle" className="hover:text-peony transition-colors">Lifestyle</Link></li>
              <li><Link to="/?category=Design" className="hover:text-peony transition-colors">Design & Art</Link></li>
              <li><Link to="/?category=Technology" className="hover:text-peony transition-colors">Technology</Link></li>
              <li><Link to="/?category=Mindfulness" className="hover:text-peony transition-colors">Mindfulness</Link></li>
            </ul>
          </div>

          {/* Newsletter subscription */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-semibold tracking-wide text-peony">Weekly Digest</h4>
            <p className="text-oatmilk/70 text-sm leading-relaxed font-poppins">
              Subscribe to get modern articles and designs delivered straight to your inbox.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-oatmilk/10 border border-oatmilk/20 text-sm text-oatmilk placeholder-oatmilk/40 focus:outline-none focus:border-peony transition-colors"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-clay text-oatmilk text-sm font-semibold hover:bg-peony hover:text-forest transition-all duration-300 shadow-sm"
              >
                {subscribed ? 'Subscribed!' : 'Subscribe'}
              </button>
            </form>
          </div>

        </div>

        {/* Legal and Copyright */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 text-xs text-oatmilk/50 font-poppins">
          <p>© {new Date().getFullYear()} BloomInk. All rights reserved.</p>
          <p className="flex items-center gap-1 mt-2 sm:mt-0">
            Made with <FiHeart className="text-clay fill-clay" /> and curated colors.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
