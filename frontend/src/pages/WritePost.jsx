import { useState, useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { FiEye, FiEdit2, FiImage, FiFileText, FiTag, FiHash, FiSave } from 'react-icons/fi';

// Simple Markdown-to-HTML parser (matches the one in BlogDetails)
const parseMarkdown = (markdown) => {
  if (!markdown) return '';
  let html = markdown
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  html = html.replace(/^### (.*?)$/gm, '<h4 class="font-serif text-lg font-bold text-forest mt-6 mb-2.5">$1</h4>');
  html = html.replace(/^## (.*?)$/gm, '<h3 class="font-serif text-xl font-bold text-forest mt-8 mb-3">$1</h3>');
  html = html.replace(/^# (.*?)$/gm, '<h2 class="font-serif text-2xl font-bold text-forest mt-10 mb-4">$1</h2>');

  html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-forest">$1</strong>');
  html = html.replace(/\*(.*?)\*/g, '<em class="italic text-forest/90">$1</em>');

  html = html.replace(/^&gt; (.*?)$/gm, '<blockquote class="border-l-4 border-peony bg-peony/10 px-5 py-3 rounded-r-2xl my-6 italic text-forest/95 font-poppins">$1</blockquote>');

  html = html.replace(/^\- (.*?)$/gm, '<li class="list-disc ml-6 mb-1.5 text-forest/80 font-poppins">$1</li>');

  html = html.split(/\n\n+/).map(para => {
    if (para.startsWith('<h') || para.startsWith('<blockquote') || para.startsWith('<li')) {
      return para;
    }
    return `<p class="mb-4 text-forest/85 leading-relaxed font-poppins text-sm sm:text-base">${para.replace(/\n/g, '<br/>')}</p>`;
  }).join('');

  return html;
};

const WritePost = () => {
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('edit');

  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState('');
  const [category, setCategory] = useState('Lifestyle');
  const [tags, setTags] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Editor view ('edit', 'preview')
  const [viewMode, setViewMode] = useState('edit');
  const contentAreaRef = useRef(null);

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    // If editId is provided, fetch blog details to prefill
    const fetchBlogForEdit = async () => {
      if (editId) {
        try {
          const { data } = await API.get(`/blogs/${editId}`);
          
          // Verify ownership
          if (data.author?._id !== user?._id && data.author !== user?._id) {
            alert('You are not authorized to edit this article.');
            navigate('/dashboard');
            return;
          }
          
          setTitle(data.title);
          setSummary(data.summary);
          setContent(data.content);
          setImage(data.image || '');
          setCategory(data.category);
          setTags(data.tags?.join(', ') || '');
        } catch (err) {
          console.error('Error fetching blog for editing:', err);
        }
      }
    };
    
    if (user) {
      fetchBlogForEdit();
    }
  }, [editId, user, token]);

  const insertMarkdown = (syntax) => {
    const textarea = contentAreaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    const selected = text.substring(start, end);

    let replacement = '';
    if (syntax === 'bold') {
      replacement = `**${selected || 'bold text'}**`;
    } else if (syntax === 'italic') {
      replacement = `*${selected || 'italic text'}*`;
    } else if (syntax === 'heading') {
      replacement = `\n## ${selected || 'Heading'}\n`;
    } else if (syntax === 'quote') {
      replacement = `\n> ${selected || 'Blockquote'}\n`;
    } else if (syntax === 'bullet') {
      replacement = `\n- ${selected || 'Bullet item'}\n`;
    }

    const updatedText = text.substring(0, start) + replacement + text.substring(end);
    setContent(updatedText);
    
    // Focus back and set selection
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + replacement.length, start + replacement.length);
    }, 0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !summary || !content) {
      alert('Title, summary, and content are required.');
      return;
    }

    setLoading(true);
    const payload = {
      title,
      summary,
      content,
      image: image || undefined,
      category,
      tags: tags ? tags.split(',').map((t) => t.trim()) : [],
    };

    try {
      if (editId) {
        await API.put(`/blogs/${editId}`, payload);
        alert('Article updated successfully!');
      } else {
        await API.post('/blogs', payload);
        alert('Article created successfully!');
      }
      navigate('/dashboard');
    } catch (err) {
      console.error('Error saving article:', err);
      alert(err.response?.data?.message || 'Error occurred while saving article.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-oatmilk flex flex-col font-poppins text-forest">
      <Navbar />

      <main className="flex-grow max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* Header Actions */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-peony/20 pb-4 gap-4">
            <div>
              <h1 className="font-serif text-3xl font-bold">
                {editId ? 'Refine Article' : 'Draft New Article'}
              </h1>
              <p className="text-xs sm:text-sm text-forest/60">
                Share your inspiration and structure it with markdown.
              </p>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setViewMode(viewMode === 'edit' ? 'preview' : 'edit')}
                className="px-4 py-2 rounded-full border border-peony/35 bg-white text-xs sm:text-sm font-semibold flex items-center gap-1.5 hover:bg-peony/10 transition-all"
              >
                {viewMode === 'edit' ? (
                  <>
                    <FiEye /> View Preview
                  </>
                ) : (
                  <>
                    <FiEdit2 /> Back to Editor
                  </>
                )}
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-5 py-2 rounded-full bg-clay text-oatmilk text-xs sm:text-sm font-semibold flex items-center gap-1.5 hover:bg-forest shadow-sm transition-all"
              >
                <FiSave /> {loading ? 'Saving...' : 'Publish'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Editor main window */}
            <div className="lg:col-span-2 space-y-6">
              {viewMode === 'edit' ? (
                <div className="space-y-5">
                  {/* Article Title */}
                  <div className="space-y-1.5">
                    <input
                      type="text"
                      placeholder="Title of your story..."
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full text-2xl sm:text-3xl font-serif font-bold text-forest bg-transparent border-b border-peony/25 pb-2 focus:outline-none focus:border-clay/50 placeholder-forest/30"
                      required
                    />
                  </div>

                  {/* Short Summary */}
                  <div className="space-y-1.5">
                    <input
                      type="text"
                      placeholder="Short summary description (appears in card grid)..."
                      value={summary}
                      onChange={(e) => setSummary(e.target.value)}
                      className="w-full text-sm text-forest bg-transparent border-b border-peony/25 pb-2 focus:outline-none focus:border-clay/50 placeholder-forest/40"
                      maxLength={180}
                      required
                    />
                  </div>

                  {/* Markdown Helper Toolbar */}
                  <div className="flex flex-wrap gap-1.5 bg-peony/10 border border-peony/20 p-2 rounded-2xl text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => insertMarkdown('bold')}
                      className="px-2.5 py-1 rounded bg-white border border-peony/10 hover:bg-peony/20"
                    >
                      Bold
                    </button>
                    <button
                      type="button"
                      onClick={() => insertMarkdown('italic')}
                      className="px-2.5 py-1 rounded bg-white border border-peony/10 hover:bg-peony/20"
                    >
                      Italic
                    </button>
                    <button
                      type="button"
                      onClick={() => insertMarkdown('heading')}
                      className="px-2.5 py-1 rounded bg-white border border-peony/10 hover:bg-peony/20"
                    >
                      Heading
                    </button>
                    <button
                      type="button"
                      onClick={() => insertMarkdown('quote')}
                      className="px-2.5 py-1 rounded bg-white border border-peony/10 hover:bg-peony/20"
                    >
                      Quote
                    </button>
                    <button
                      type="button"
                      onClick={() => insertMarkdown('bullet')}
                      className="px-2.5 py-1 rounded bg-white border border-peony/10 hover:bg-peony/20"
                    >
                      List Item
                    </button>
                  </div>

                  {/* Body Textarea */}
                  <div className="space-y-1">
                    <textarea
                      ref={contentAreaRef}
                      rows="15"
                      placeholder="Once upon a time, in a world of pastel designs..."
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      className="w-full p-5 rounded-3xl bg-white border border-peony/20 text-sm focus:outline-none focus:border-clay/40 shadow-sm leading-relaxed resize-y font-mono"
                      required
                    />
                  </div>
                </div>
              ) : (
                /* Live Preview Window */
                <div className="bg-white rounded-3xl p-8 border border-peony/25 shadow-sm min-h-[450px]">
                  <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-peony text-forest tracking-wide uppercase font-poppins border border-peony/20">
                    {category}
                  </span>
                  <h1 className="font-serif text-3xl font-bold text-forest mt-4 mb-3 leading-tight">
                    {title || 'Untitled Article'}
                  </h1>
                  <p className="text-forest/50 text-sm italic mb-6 border-b border-peony/10 pb-4">
                    {summary || 'No summary written yet.'}
                  </p>

                  <div
                    className="prose prose-stone max-w-none font-poppins"
                    dangerouslySetInnerHTML={{ __html: parseMarkdown(content) || '<p class="italic text-forest/40">Write content to see the live rendering...</p>' }}
                  />
                </div>
              )}
            </div>

            {/* Sidebar properties */}
            <div className="space-y-6">
              
              {/* Categorization & Metadata */}
              <div className="bg-white p-6 rounded-[28px] border border-peony/20 shadow-sm space-y-5">
                <h3 className="font-serif font-bold text-md border-b border-peony/10 pb-2.5">Properties</h3>
                
                {/* Category Dropdown */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-forest/60 flex items-center gap-1.5">
                    <FiFileText size={13} /> Select Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-peony/10 border border-peony/20 text-xs sm:text-sm font-medium focus:outline-none"
                  >
                    {['Lifestyle', 'Design', 'Technology', 'Mindfulness', 'Travel', 'Art'].map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Comma-separated Tags */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-forest/60 flex items-center gap-1.5">
                    <FiTag size={13} /> Tags (Comma separated)
                  </label>
                  <input
                    type="text"
                    placeholder="slowliving, copenhagen, design"
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-peony/10 border border-peony/20 text-xs sm:text-sm focus:outline-none placeholder-forest/40"
                  />
                </div>
              </div>

              {/* Cover Banner properties */}
              <div className="bg-white p-6 rounded-[28px] border border-peony/20 shadow-sm space-y-4">
                <h3 className="font-serif font-bold text-md border-b border-peony/10 pb-2.5">Cover Image</h3>
                
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-forest/60 flex items-center gap-1.5">
                    <FiImage size={13} /> Cover Image URL
                  </label>
                  <input
                    type="text"
                    placeholder="https://unsplash.com/..."
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-peony/10 border border-peony/20 text-xs sm:text-sm focus:outline-none placeholder-forest/40"
                  />
                </div>

                {/* Image Live Preview */}
                {image && (
                  <div className="space-y-1.5 pt-2">
                    <p className="text-[10px] font-semibold text-forest/50">Thumbnail Preview</p>
                    <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden border border-peony/20">
                      <img
                        src={image}
                        alt="Cover Preview"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=800&fit=crop';
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>

            </div>

          </div>
        </form>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default WritePost;
