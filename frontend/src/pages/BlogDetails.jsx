import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CommentSection from '../components/CommentSection';
import { DetailSkeleton } from '../components/LoadingSkeleton';
import { FiHeart, FiBookmark, FiShare2, FiArrowLeft, FiClock, FiCalendar } from 'react-icons/fi';

// A simple regex-based markdown parser to render blog posts beautifully
const parseMarkdown = (markdown) => {
  if (!markdown) return '';
  let html = markdown
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Headings
  html = html.replace(/^### (.*?)$/gm, '<h4 class="font-serif text-lg font-bold text-forest mt-6 mb-2.5">$1</h4>');
  html = html.replace(/^## (.*?)$/gm, '<h3 class="font-serif text-xl font-bold text-forest mt-8 mb-3">$1</h3>');
  html = html.replace(/^# (.*?)$/gm, '<h2 class="font-serif text-2xl font-bold text-forest mt-10 mb-4">$1</h2>');

  // Bold / Italic
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-forest">$1</strong>');
  html = html.replace(/\*(.*?)\*/g, '<em class="italic text-forest/90">$1</em>');

  // Blockquotes
  html = html.replace(/^&gt; (.*?)$/gm, '<blockquote class="border-l-4 border-peony bg-peony/10 px-5 py-3 rounded-r-2xl my-6 italic text-forest/95 font-poppins">$1</blockquote>');

  // Lists
  html = html.replace(/^\- (.*?)$/gm, '<li class="list-disc ml-6 mb-1.5 text-forest/80 font-poppins">$1</li>');

  // Line breaks & paragraphs (split by double newline)
  html = html.split(/\n\n+/).map(para => {
    if (para.startsWith('<h') || para.startsWith('<blockquote') || para.startsWith('<li')) {
      return para;
    }
    return `<p class="mb-4 text-forest/85 leading-relaxed font-poppins text-sm sm:text-base">${para.replace(/\n/g, '<br/>')}</p>`;
  }).join('');

  return html;
};

const BlogDetails = () => {
  const { id } = useParams();
  const { user, toggleLocalBookmark } = useAuth();
  const navigate = useNavigate();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [relatedPosts, setRelatedPosts] = useState([]);

  // Reading progress bar calculator
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const currentScroll = window.scrollY;
        setScrollProgress((currentScroll / totalScroll) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fetchBlogDetails = async () => {
    setLoading(true);
    try {
      const { data } = await API.get(`/blogs/${id}`);
      setBlog(data);
      
      // Fetch related posts (same category, excluding current post)
      const relatedRes = await API.get(`/blogs?category=${encodeURIComponent(data.category)}`);
      const filtered = relatedRes.data.filter((post) => post._id !== id).slice(0, 3);
      setRelatedPosts(filtered);

      setLoading(false);
    } catch (err) {
      console.error('Error fetching blog details:', err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogDetails();
    window.scrollTo(0, 0);
  }, [id]);

  const handleLike = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      const { data } = await API.put(`/blogs/${blog._id}/like`);
      setBlog((prev) => ({ ...prev, likes: data }));
    } catch (err) {
      console.error('Error liking blog:', err);
    }
  };

  const handleBookmark = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      await API.put(`/blogs/${blog._id}/bookmark`);
      toggleLocalBookmark(blog._id);
    } catch (err) {
      console.error('Error bookmarking blog:', err);
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Article link copied to clipboard!');
  };

  const handleShareTwitter = () => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(`Check out "${blog.title}" on BloomInk!`);
    window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, '_blank');
  };

  const isLiked = user && blog?.likes?.includes(user._id);
  const isBookmarked = user && user.bookmarks?.includes(blog?._id);

  if (loading) {
    return (
      <div className="min-h-screen bg-oatmilk flex flex-col">
        <Navbar />
        <main className="flex-grow pt-8">
          <DetailSkeleton />
        </main>
        <Footer />
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-oatmilk flex flex-col">
        <Navbar />
        <main className="flex-grow flex items-center justify-center p-8">
          <div className="text-center space-y-4">
            <h2 className="font-serif text-3xl font-bold text-forest">Article Not Found</h2>
            <p className="text-forest/60">The blog post you are looking for does not exist or has been deleted.</p>
            <Link to="/" className="inline-block px-6 py-2.5 rounded-full bg-clay text-oatmilk font-semibold">
              Back to Home
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-oatmilk flex flex-col relative">
      {/* Scroll Reading Progress Bar */}
      <div
        className="fixed top-0 left-0 h-1 bg-clay z-[100] transition-all duration-100 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Navbar */}
      <Navbar />

      <main className="flex-grow max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Back Link */}
        <Link to="/" className="inline-flex items-center gap-1.5 text-forest/60 hover:text-clay text-sm font-semibold font-poppins mb-8 transition-colors">
          <FiArrowLeft size={16} /> Back to stories
        </Link>

        {/* Article Meta Header */}
        <article className="space-y-6">
          <div className="text-center space-y-4">
            <span className="px-4 py-1.5 rounded-full text-xs font-semibold bg-peony text-forest tracking-wide font-poppins uppercase border border-peony/40">
              {blog.category}
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-forest leading-tight tracking-tight max-w-3xl mx-auto">
              {blog.title}
            </h1>
            
            {/* Meta tags */}
            <div className="flex flex-wrap items-center justify-center gap-5 pt-2 text-xs sm:text-sm text-forest/50 font-poppins">
              <div className="flex items-center gap-2">
                <FiCalendar />
                <span>
                  {new Date(blog.createdAt).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
              </div>
              <span className="hidden sm:inline w-1 h-1 rounded-full bg-forest/30"></span>
              <div className="flex items-center gap-2">
                <FiClock />
                <span>{blog.readTime}</span>
              </div>
            </div>
          </div>

          {/* Featured Image */}
          <div className="aspect-[21/9] w-full rounded-[32px] overflow-hidden shadow-md border border-peony/25 bg-peony/10">
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-full object-cover select-none"
            />
          </div>

          {/* Author Block & Interactions Header */}
          <div className="flex flex-col sm:flex-row justify-between items-center py-5 border-y border-peony/20 gap-4">
            {/* Author */}
            <div className="flex items-center gap-3">
              <img
                src={blog.author?.avatar}
                alt={blog.author?.username}
                className="w-11 h-11 rounded-full object-cover border-2 border-peony"
              />
              <div className="font-poppins">
                <p className="text-sm font-bold text-forest leading-tight">{blog.author?.username}</p>
                <p className="text-xs text-forest/50">{blog.author?.bio || 'Digital curator & minimalist.'}</p>
              </div>
            </div>

            {/* Interaction Badges */}
            <div className="flex items-center gap-4 text-forest/60">
              <button
                onClick={handleLike}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-peony/30 transition-all ${
                  isLiked
                    ? 'bg-clay text-oatmilk border-clay shadow-sm'
                    : 'bg-white hover:bg-peony/15 hover:text-clay'
                }`}
              >
                <FiHeart className={isLiked ? 'fill-oatmilk stroke-oatmilk' : ''} size={15} />
                <span className="text-xs font-semibold font-poppins">{blog.likes?.length || 0}</span>
              </button>

              <button
                onClick={handleBookmark}
                className={`p-2 rounded-full border border-peony/30 transition-all ${
                  isBookmarked
                    ? 'bg-clay text-oatmilk border-clay shadow-sm'
                    : 'bg-white hover:bg-peony/15 hover:text-clay'
                }`}
              >
                <FiBookmark className={isBookmarked ? 'fill-oatmilk stroke-oatmilk' : ''} size={15} />
              </button>

              <div className="relative group/share">
                <button
                  onClick={handleCopyLink}
                  className="p-2 rounded-full border border-peony/30 bg-white hover:bg-peony/15 hover:text-clay transition-all"
                  title="Share Article"
                >
                  <FiShare2 size={15} />
                </button>
                <div className="hidden group-hover/share:block absolute right-0 bottom-full mb-2 w-32 rounded-xl bg-forest text-oatmilk text-xs py-1 border border-peony/10 shadow-lg font-poppins z-50">
                  <button onClick={handleShareTwitter} className="w-full text-left px-3 py-1.5 hover:bg-clay/55">Twitter</button>
                  <button onClick={handleCopyLink} className="w-full text-left px-3 py-1.5 hover:bg-clay/55">Copy Link</button>
                </div>
              </div>
            </div>
          </div>

          {/* Article Body Content */}
          <div
            className="prose prose-stone max-w-none pt-4 pb-12 border-b border-peony/25 font-poppins"
            dangerouslySetInnerHTML={{ __html: parseMarkdown(blog.content) }}
          />

          {/* Comments Section */}
          <div className="py-8">
            <CommentSection blogId={blog._id} />
          </div>

          {/* Related Articles Segment */}
          {relatedPosts.length > 0 && (
            <div className="pt-10 border-t border-peony/25 space-y-6">
              <h3 className="font-serif text-xl font-bold text-forest">Related in {blog.category}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {relatedPosts.map((post) => (
                  <Link
                    key={post._id}
                    to={`/blog/${post._id}`}
                    className="flex flex-col bg-white border border-peony/10 rounded-2xl overflow-hidden hover:shadow-md transition-all duration-300"
                  >
                    <div className="aspect-[16/10] bg-peony/10">
                      <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-4 flex flex-col justify-between flex-grow font-poppins">
                      <h4 className="font-serif font-bold text-forest text-sm line-clamp-2 mb-1.5 hover:text-clay">{post.title}</h4>
                      <p className="text-[10px] text-forest/40">{post.readTime}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

        </article>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default BlogDetails;
