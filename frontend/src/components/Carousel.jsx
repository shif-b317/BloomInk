import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiClock, FiUser } from 'react-icons/fi';

const fallbackSlides = [
  {
    _id: 'featured-1',
    title: 'Cultivating Creative Rituals: How to Find Your Flow in a Distracted World',
    summary: 'Explore the daily habits and ambient structures that support deep creative focus, from tea ceremonies to offline sketching.',
    image: 'https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?q=80&w=1200&fit=crop',
    category: 'Mindfulness',
    author: { username: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=256&h=256&fit=crop' },
    readTime: '5 min read',
    createdAt: new Date().toISOString(),
  },
  {
    _id: 'featured-2',
    title: 'The Soft Editorial Design Trend: Why Pastel Minimalism is Reclaiming the Web',
    summary: 'Analyzing the shift from high-contrast grids to fluid typography, warm backgrounds, and organic color palettes in modern web development.',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1200&fit=crop',
    category: 'Design',
    author: { username: 'Julian Vane', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=256&h=256&fit=crop' },
    readTime: '4 min read',
    createdAt: new Date().toISOString(),
  },
  {
    _id: 'featured-3',
    title: 'Oat Milk & Eucalyptus: A Sensory Tour of Copenhagen’s Design Studios',
    summary: 'A visual diary documenting the interior design styles, material selections, and serene workspaces of Denmark’s capital.',
    image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1200&fit=crop',
    category: 'Travel',
    author: { username: 'Soren Kierk', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=256&h=256&fit=crop' },
    readTime: '6 min read',
    createdAt: new Date().toISOString(),
  }
];

const Carousel = ({ blogs }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const slides = blogs && blogs.length > 0 ? blogs.slice(0, 3) : fallbackSlides;

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 8000);
    return () => clearInterval(timer);
  }, [currentIndex, slides.length]);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + slides.length) % slides.length);
  };

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  const [direction, setDirection] = useState(0);

  const triggerNext = () => {
    setDirection(1);
    handleNext();
  };

  const triggerPrev = () => {
    setDirection(-1);
    handlePrev();
  };

  const activeSlide = slides[currentIndex];

  return (
    <div className="relative w-full h-[380px] sm:h-[480px] rounded-[32px] overflow-hidden shadow-lg border border-peony/20 bg-white">
      {/* Background slide */}
      <div className="absolute inset-0 bg-gradient-to-r from-forest/80 via-forest/40 to-transparent z-10" />
      <img
        src={activeSlide.image}
        alt={activeSlide.title}
        className="absolute inset-0 w-full h-full object-cover select-none"
      />

      {/* Slide text details */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-12 z-20 text-oatmilk max-w-2xl">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          {/* Tag */}
          <div>
            <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-peony text-forest shadow-sm tracking-wide font-poppins uppercase">
              {activeSlide.category}
            </span>
          </div>

          {/* Title */}
          <Link to={`/blog/${activeSlide._id}`} className="block hover:underline">
            <h2 className="font-serif text-2xl sm:text-4xl font-bold leading-tight">
              {activeSlide.title}
            </h2>
          </Link>

          {/* Description summary */}
          <p className="text-oatmilk/80 text-sm sm:text-base leading-relaxed line-clamp-2 font-poppins">
            {activeSlide.summary}
          </p>

          {/* Author metadata */}
          <div className="flex items-center gap-4 pt-2 font-poppins text-xs sm:text-sm text-oatmilk/90">
            <div className="flex items-center gap-2">
              <img
                src={activeSlide.author?.avatar}
                alt={activeSlide.author?.username}
                className="w-8 h-8 rounded-full object-cover border border-oatmilk/35"
              />
              <span className="font-medium">{activeSlide.author?.username}</span>
            </div>
            <span className="w-1.5 h-1.5 rounded-full bg-oatmilk/40"></span>
            <div className="flex items-center gap-1">
              <FiClock size={14} />
              <span>{activeSlide.readTime}</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Sliding Arrow buttons */}
      <div className="absolute bottom-6 right-6 sm:bottom-12 sm:right-12 z-30 flex items-center gap-2">
        <button
          onClick={triggerPrev}
          className="w-10 h-10 rounded-full bg-oatmilk/15 backdrop-blur-md border border-oatmilk/20 flex items-center justify-center hover:bg-peony hover:text-forest transition-colors text-oatmilk focus:outline-none"
        >
          <FiChevronLeft size={20} />
        </button>
        <button
          onClick={triggerNext}
          className="w-10 h-10 rounded-full bg-oatmilk/15 backdrop-blur-md border border-oatmilk/20 flex items-center justify-center hover:bg-peony hover:text-forest transition-colors text-oatmilk focus:outline-none"
        >
          <FiChevronRight size={20} />
        </button>
      </div>

      {/* Dots navigation indicator */}
      <div className="absolute top-6 right-6 sm:top-12 z-30 flex items-center gap-1.5 bg-forest/40 backdrop-blur-sm px-3 py-1.5 rounded-full border border-oatmilk/10">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              setDirection(idx > currentIndex ? 1 : -1);
              setCurrentIndex(idx);
            }}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              idx === currentIndex ? 'bg-peony w-4' : 'bg-oatmilk/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;
