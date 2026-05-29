import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHeart, FiMessageSquare, FiBookmark } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';

const BlogCard = ({ blog, onLikeToggle, onBookmarkToggle }) => {
  const { user, toggleLocalBookmark } = useAuth();
  
  const formattedDate = new Date(blog.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const isLiked = user && blog.likes?.includes(user._id);
  const isBookmarked = user && user.bookmarks?.includes(blog._id);

  const handleLike = async (e) => {
    e.preventDefault();
    if (!user) return; // redirect to login or show tooltip
    try {
      const { data } = await API.put(`/blogs/${blog._id}/like`);
      if (onLikeToggle) onLikeToggle(blog._id, data);
    } catch (err) {
      console.error('Error liking blog:', err);
    }
  };

  const handleBookmark = async (e) => {
    e.preventDefault();
    if (!user) return;
    try {
      const { data } = await API.put(`/blogs/${blog._id}/bookmark`);
      toggleLocalBookmark(blog._id);
      if (onBookmarkToggle) onBookmarkToggle(blog._id, data);
    } catch (err) {
      console.error('Error bookmarking blog:', err);
    }
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="group relative flex flex-col bg-white rounded-3xl overflow-hidden border border-peony/20 shadow-[0_4px_20px_-4px_rgba(78,90,70,0.06)] hover:shadow-[0_12px_30px_-6px_rgba(78,90,70,0.12)] transition-shadow duration-300"
    >
      {/* Blog Image */}
      <Link to={`/blog/${blog._id}`} className="relative block aspect-[4/3] overflow-hidden bg-peony/10">
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-oatmilk/90 backdrop-blur-sm text-forest border border-peony/20 shadow-sm font-poppins">
            {blog.category}
          </span>
        </div>
      </Link>

      {/* Content */}
      <div className="flex-1 flex flex-col p-6">
        {/* Meta details */}
        <div className="flex justify-between items-center text-xs text-forest/50 mb-3 font-poppins">
          <span>{blog.readTime}</span>
          <span className="w-1 h-1 rounded-full bg-forest/30"></span>
          <span>{formattedDate}</span>
        </div>

        {/* Title */}
        <Link to={`/blog/${blog._id}`} className="block group-hover:text-clay transition-colors duration-300">
          <h3 className="font-serif text-xl font-bold leading-snug mb-2.5 text-forest line-clamp-2">
            {blog.title}
          </h3>
        </Link>

        {/* Summary Description */}
        <p className="text-forest/70 text-sm leading-relaxed mb-6 font-poppins line-clamp-3">
          {blog.summary}
        </p>

        {/* Card Footer (Author & Interactions) */}
        <div className="mt-auto pt-4 border-t border-peony/10 flex justify-between items-center">
          {/* Author avatar */}
          <div className="flex items-center gap-2.5">
            <img
              src={blog.author?.avatar}
              alt={blog.author?.username}
              className="w-8 h-8 rounded-full object-cover border border-peony"
            />
            <div>
              <p className="text-xs font-semibold text-forest leading-none">
                {blog.author?.username}
              </p>
            </div>
          </div>

          {/* Engagement Icons */}
          <div className="flex items-center gap-3.5 text-forest/60">
            <button
              onClick={handleLike}
              className={`flex items-center gap-1 hover:text-clay transition-colors ${
                isLiked ? 'text-clay font-bold' : ''
              }`}
              disabled={!user}
            >
              <FiHeart className={isLiked ? 'fill-clay stroke-clay' : ''} size={15} />
              <span className="text-xs font-poppins">{blog.likes?.length || 0}</span>
            </button>

            <button
              onClick={handleBookmark}
              className={`hover:text-clay transition-colors ${
                isBookmarked ? 'text-clay' : ''
              }`}
              disabled={!user}
            >
              <FiBookmark className={isBookmarked ? 'fill-clay stroke-clay' : ''} size={15} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default BlogCard;
