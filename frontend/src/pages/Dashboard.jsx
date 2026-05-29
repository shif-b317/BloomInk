import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { DashboardSkeleton } from '../components/LoadingSkeleton';
import { FiFolder, FiBookmark, FiHeart, FiFileText, FiPlus, FiEdit, FiTrash2, FiEye, FiSettings } from 'react-icons/fi';

const Dashboard = () => {
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Active Tab ('posts', 'bookmarks')
  const currentTab = searchParams.get('tab') || 'posts';

  const [userBlogs, setUserBlogs] = useState([]);
  const [bookmarkedBlogs, setBookmarkedBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Stats calculation
  const totalPosts = userBlogs.length;
  const totalLikes = userBlogs.reduce((acc, curr) => acc + (curr.likes?.length || 0), 0);
  const totalReadTime = userBlogs.reduce((acc, curr) => acc + parseInt(curr.readTime || 0), 0);

  const fetchDashboardData = async () => {
    if (!user) return;
    setLoading(true);
    try {
      // 1. Fetch user-owned blogs
      const postsRes = await API.get(`/blogs?author=${user._id}`);
      setUserBlogs(postsRes.data);

      // 2. Fetch user bookmarks
      const bookmarksRes = await API.get(`/blogs?bookmarksOf=${user._id}`);
      setBookmarkedBlogs(bookmarksRes.data);

      setLoading(false);
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    fetchDashboardData();
  }, [user, token, currentTab]);

  const handleDeletePost = async (id) => {
    if (!window.confirm('Are you sure you want to permanently delete this blog post?')) return;
    try {
      await API.delete(`/blogs/${id}`);
      setUserBlogs((prev) => prev.filter((blog) => blog._id !== id));
      alert('Post deleted successfully');
    } catch (err) {
      console.error('Error deleting blog post:', err);
      alert('Failed to delete post.');
    }
  };

  const handleTabChange = (tabName) => {
    setSearchParams({ tab: tabName });
  };

  return (
    <div className="min-h-screen bg-oatmilk flex flex-col font-poppins text-forest">
      {/* Navbar */}
      <Navbar />

      <div className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Dashboard Sidebar navigation */}
          <div className="lg:col-span-1 space-y-3">
            {/* User Profile Summary card */}
            {user && (
              <div className="bg-white border border-peony/20 rounded-3xl p-5 text-center shadow-sm">
                <img
                  src={user.avatar}
                  alt={user.username}
                  className="w-16 h-16 rounded-full object-cover mx-auto border border-peony"
                />
                <h3 className="font-serif text-lg font-bold mt-3 leading-tight">{user.username}</h3>
                <p className="text-xs text-forest/50 truncate mb-3">{user.email}</p>
                <p className="text-xs text-forest/75 line-clamp-2 italic px-2">"{user.bio}"</p>
              </div>
            )}

            {/* Nav Menu */}
            <div className="bg-white border border-peony/20 rounded-3xl p-3 shadow-sm space-y-1">
              <button
                onClick={() => handleTabChange('posts')}
                className={`flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  currentTab === 'posts'
                    ? 'bg-clay text-oatmilk shadow-sm'
                    : 'hover:bg-peony/10 text-forest/80'
                }`}
              >
                <FiFileText size={16} /> My Articles
              </button>
              <button
                onClick={() => handleTabChange('bookmarks')}
                className={`flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  currentTab === 'bookmarks'
                    ? 'bg-clay text-oatmilk shadow-sm'
                    : 'hover:bg-peony/10 text-forest/80'
                }`}
              >
                <FiBookmark size={16} /> Bookmarked Posts
              </button>
              <Link
                to="/profile"
                className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-peony/10 text-forest/80 transition-colors"
              >
                <FiSettings size={16} /> Settings
              </Link>
            </div>
          </div>

          {/* Main Dashboard Panel */}
          <div className="lg:col-span-3 space-y-8">
            
            {/* Header and CTA */}
            <div className="flex justify-between items-center">
              <div>
                <h1 className="font-serif text-3xl font-bold text-forest">
                  {currentTab === 'posts' ? 'My Articles' : 'Bookmarked Posts'}
                </h1>
                <p className="text-xs sm:text-sm text-forest/60">
                  {currentTab === 'posts'
                    ? 'Manage your draft and published articles.'
                    : 'Articles you have saved to read later.'}
                </p>
              </div>
              
              {currentTab === 'posts' && (
                <Link
                  to="/write"
                  className="flex items-center gap-1.5 px-4.5 py-2 rounded-full bg-clay text-oatmilk text-xs sm:text-sm font-semibold hover:bg-forest shadow-sm transition-all"
                >
                  <FiPlus size={15} /> Create Article
                </Link>
              )}
            </div>

            {/* Analytics Metric Cards (only shown on 'posts' tab) */}
            {currentTab === 'posts' && !loading && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {/* Total posts */}
                <div className="bg-white p-5 rounded-3xl border border-peony/25 shadow-sm flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-peony/20 flex items-center justify-center text-clay">
                    <FiFileText size={20} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-forest">{totalPosts}</p>
                    <p className="text-xs text-forest/50">Total Articles</p>
                  </div>
                </div>

                {/* Total Likes */}
                <div className="bg-white p-5 rounded-3xl border border-peony/25 shadow-sm flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-peony/20 flex items-center justify-center text-clay">
                    <FiHeart size={20} className="fill-clay" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-forest">{totalLikes}</p>
                    <p className="text-xs text-forest/50">Likes Gained</p>
                  </div>
                </div>

                {/* Total Read Time */}
                <div className="bg-white p-5 rounded-3xl border border-peony/25 shadow-sm flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-peony/20 flex items-center justify-center text-clay">
                    <FiFolder size={20} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-forest">{totalReadTime || 0}m</p>
                    <p className="text-xs text-forest/50">Writing Volume</p>
                  </div>
                </div>
              </div>
            )}

            {/* Content view loading / empty states / lists */}
            {loading ? (
              <DashboardSkeleton />
            ) : currentTab === 'posts' ? (
              userBlogs.length === 0 ? (
                <div className="bg-white border border-peony/20 rounded-[28px] p-12 text-center space-y-4">
                  <FiFileText size={48} className="mx-auto text-coastal" />
                  <h3 className="font-serif text-lg font-bold">Write your first article</h3>
                  <p className="text-sm text-forest/60 max-w-sm mx-auto">
                    You haven’t published any articles yet. Let’s share your thoughts with the community.
                  </p>
                  <Link
                    to="/write"
                    className="inline-block px-5 py-2 bg-clay text-oatmilk text-xs font-semibold rounded-full hover:bg-forest"
                  >
                    Draft First Post
                  </Link>
                </div>
              ) : (
                /* Table list */
                <div className="bg-white border border-peony/20 rounded-[28px] overflow-hidden shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-forest">
                      <thead>
                        <tr className="bg-peony/10 border-b border-peony/20 text-xs font-semibold uppercase tracking-wider text-forest/60">
                          <th className="py-4 px-6">Article</th>
                          <th className="py-4 px-6">Category</th>
                          <th className="py-4 px-6 text-center">Likes</th>
                          <th className="py-4 px-6 text-center">Date</th>
                          <th className="py-4 px-6 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-peony/10 text-sm font-poppins">
                        {userBlogs.map((blog) => (
                          <tr key={blog._id} className="hover:bg-peony/5 transition-colors">
                            {/* Title & image */}
                            <td className="py-4 px-6 flex items-center gap-3">
                              <img
                                src={blog.image}
                                alt={blog.title}
                                className="w-11 h-11 rounded-xl object-cover border border-peony/30 bg-peony/10 flex-shrink-0"
                              />
                              <div className="min-w-0 max-w-xs sm:max-w-md">
                                <Link to={`/blog/${blog._id}`} className="font-serif font-bold text-forest hover:text-clay block truncate text-base">
                                  {blog.title}
                                </Link>
                                <span className="text-[10px] text-forest/40">{blog.readTime}</span>
                              </div>
                            </td>
                            {/* Category */}
                            <td className="py-4 px-6">
                              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-peony/30 text-forest font-poppins">
                                {blog.category}
                              </span>
                            </td>
                            {/* Likes */}
                            <td className="py-4 px-6 text-center font-medium">
                              {blog.likes?.length || 0}
                            </td>
                            {/* Date */}
                            <td className="py-4 px-6 text-center text-xs text-forest/60">
                              {new Date(blog.createdAt).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric',
                              })}
                            </td>
                            {/* Actions */}
                            <td className="py-4 px-6 text-right">
                              <div className="flex justify-end gap-3.5">
                                <Link
                                  to={`/blog/${blog._id}`}
                                  className="text-coastal hover:text-forest"
                                  title="View Post"
                                >
                                  <FiEye size={16} />
                                </Link>
                                <Link
                                  to={`/write?edit=${blog._id}`}
                                  className="text-coastal hover:text-clay"
                                  title="Edit Post"
                                >
                                  <FiEdit size={16} />
                                </Link>
                                <button
                                  onClick={() => handleDeletePost(blog._id)}
                                  className="text-coastal hover:text-clay"
                                  title="Delete Post"
                                >
                                  <FiTrash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )
            ) : (
              /* Bookmarks Tab */
              bookmarkedBlogs.length === 0 ? (
                <div className="bg-white border border-peony/20 rounded-[28px] p-12 text-center space-y-4">
                  <FiBookmark size={48} className="mx-auto text-coastal" />
                  <h3 className="font-serif text-lg font-bold">No saved articles</h3>
                  <p className="text-sm text-forest/60 max-w-sm mx-auto">
                    Articles you bookmark will appear here for comfortable reading anytime.
                  </p>
                  <Link
                    to="/"
                    className="inline-block px-5 py-2 bg-clay text-oatmilk text-xs font-semibold rounded-full hover:bg-forest"
                  >
                    Browse Homepage
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {bookmarkedBlogs.map((blog) => (
                    <div
                      key={blog._id}
                      className="bg-white border border-peony/20 rounded-3xl p-5 shadow-sm flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <img
                          src={blog.image}
                          alt={blog.title}
                          className="w-full h-36 rounded-2xl object-cover border border-peony/20"
                        />
                        <span className="text-[10px] font-semibold tracking-wider text-clay uppercase block">
                          {blog.category}
                        </span>
                        <Link to={`/blog/${blog._id}`} className="font-serif font-bold text-forest hover:text-clay block text-lg line-clamp-2 leading-snug">
                          {blog.title}
                        </Link>
                        <p className="text-xs text-forest/60 font-poppins line-clamp-2">{blog.summary}</p>
                      </div>
                      <div className="mt-4 pt-3.5 border-t border-peony/10 flex justify-between items-center text-xs text-forest/50">
                        <div className="flex items-center gap-1.5">
                          <img src={blog.author?.avatar} alt="" className="w-5 h-5 rounded-full object-cover" />
                          <span>{blog.author?.username}</span>
                        </div>
                        <Link to={`/blog/${blog._id}`} className="text-clay font-bold hover:underline">
                          Read Now
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )
            )}

          </div>

        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Dashboard;
