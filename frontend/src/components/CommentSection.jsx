import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import { FiSend, FiEdit2, FiTrash2, FiMessageSquare } from 'react-icons/fi';

const CommentSection = ({ blogId }) => {
  const { user } = useAuth();
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [loading, setLoading] = useState(true);

  // Fetch comments
  const fetchComments = async () => {
    try {
      const { data } = await API.get(`/comments/blog/${blogId}`);
      setComments(data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching comments:', err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [blogId]);

  // Submit comment
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      const { data } = await API.post(`/comments/blog/${blogId}`, { text: newComment });
      setComments((prev) => [data, ...prev]);
      setNewComment('');
    } catch (err) {
      console.error('Error submitting comment:', err);
    }
  };

  // Edit comment
  const handleEdit = (comment) => {
    setEditingId(comment._id);
    setEditText(comment.text);
  };

  const handleUpdate = async (id) => {
    if (!editText.trim()) return;
    try {
      const { data } = await API.put(`/comments/${id}`, { text: editText });
      setComments((prev) => prev.map((c) => (c._id === id ? data : c)));
      setEditingId(null);
      setEditText('');
    } catch (err) {
      console.error('Error updating comment:', err);
    }
  };

  // Delete comment
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this comment?')) return;
    try {
      await API.delete(`/comments/${id}`);
      setComments((prev) => prev.filter((c) => c._id !== id));
    } catch (err) {
      console.error('Error deleting comment:', err);
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="space-y-8 font-poppins text-forest">
      <div className="flex items-center gap-2.5 border-b border-peony/20 pb-4">
        <FiMessageSquare className="text-clay" size={20} />
        <h3 className="font-serif text-xl font-bold">Comments ({comments.length})</h3>
      </div>

      {/* Add comment box */}
      {user ? (
        <form onSubmit={handleSubmit} className="flex gap-4 items-start">
          <img
            src={user.avatar}
            alt={user.username}
            className="w-10 h-10 rounded-full object-cover border border-peony mt-1"
          />
          <div className="flex-1 relative">
            <textarea
              rows="3"
              placeholder="Join the conversation..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-peony/10 border border-peony/30 text-sm focus:outline-none focus:border-clay/50 focus:bg-white transition-all duration-300 resize-none"
            />
            <button
              type="submit"
              className="absolute right-3.5 bottom-4 p-2 bg-clay text-oatmilk rounded-full hover:bg-forest transition-colors shadow-sm"
            >
              <FiSend size={15} />
            </button>
          </div>
        </form>
      ) : (
        <div className="p-5 rounded-2xl bg-peony/10 border border-peony/20 text-center">
          <p className="text-sm text-forest/70 mb-3">Please log in to share your thoughts.</p>
          <a
            href="/login"
            className="inline-block px-5 py-1.5 rounded-full bg-clay text-oatmilk text-xs font-semibold hover:bg-forest transition-colors"
          >
            Log In / Register
          </a>
        </div>
      )}

      {/* Comments List */}
      {loading ? (
        <div className="text-center text-sm text-forest/50">Loading comments...</div>
      ) : comments.length === 0 ? (
        <div className="text-center text-sm text-forest/40 py-4 italic">No comments yet. Be the first to share your thoughts!</div>
      ) : (
        <div className="space-y-6">
          {comments.map((comment) => (
            <div key={comment._id} className="flex gap-4 items-start">
              <img
                src={comment.user?.avatar}
                alt={comment.user?.username}
                className="w-10 h-10 rounded-full object-cover border border-peony"
              />
              
              <div className="flex-1 bg-white rounded-2xl p-4 border border-peony/10 shadow-sm relative">
                {/* Author and Date */}
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-sm font-semibold text-forest">{comment.user?.username}</span>
                  <span className="text-xs text-forest/40">{formatDate(comment.createdAt)}</span>
                </div>

                {/* Text Content */}
                {editingId === comment._id ? (
                  <div className="mt-2 space-y-2">
                    <textarea
                      rows="2"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-peony/5 border border-peony/20 text-sm focus:outline-none focus:border-clay"
                    />
                    <div className="flex justify-end gap-2 text-xs">
                      <button
                        onClick={() => setEditingId(null)}
                        className="px-3 py-1 rounded-full border border-peony/40 hover:bg-peony/10"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => handleUpdate(comment._id)}
                        className="px-3 py-1 rounded-full bg-clay text-oatmilk hover:bg-forest"
                      >
                        Save
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm leading-relaxed text-forest/80 font-poppins whitespace-pre-line">
                    {comment.text}
                  </p>
                )}

                {/* Edit / Delete Triggers (only for comment owner) */}
                {user && user._id === comment.user?._id && editingId !== comment._id && (
                  <div className="absolute right-4 top-4 flex items-center gap-2 opacity-0 hover:opacity-100 group-hover:opacity-100 transition-opacity bg-white pl-2">
                    {/* Wait, adding hover states to parent to trigger this: let's keep them visible but muted by default */}
                    <div className="flex items-center gap-2.5 text-forest/40">
                      <button
                        onClick={() => handleEdit(comment)}
                        className="hover:text-clay transition-colors"
                        title="Edit Comment"
                      >
                        <FiEdit2 size={13} />
                      </button>
                      <button
                        onClick={() => handleDelete(comment._id)}
                        className="hover:text-clay transition-colors"
                        title="Delete Comment"
                      >
                        <FiTrash2 size={13} />
                      </button>
                    </div>
                  </div>
                )}
                {/* Fallback visible controls for mobile/touch */}
                {user && user._id === comment.user?._id && editingId !== comment._id && (
                  <div className="flex justify-end gap-3.5 mt-2.5 pt-2 border-t border-peony/5 text-xs text-forest/40 sm:hidden">
                    <button onClick={() => handleEdit(comment)} className="flex items-center gap-1 hover:text-clay">
                      <FiEdit2 size={11} /> Edit
                    </button>
                    <button onClick={() => handleDelete(comment._id)} className="flex items-center gap-1 hover:text-clay">
                      <FiTrash2 size={11} /> Delete
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CommentSection;
