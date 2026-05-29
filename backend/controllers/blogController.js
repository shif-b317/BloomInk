import Blog from '../models/Blog.js';
import User from '../models/User.js';

// Helper to calculate read time
const calculateReadTime = (content) => {
  const wordsPerMinute = 200;
  const words = content ? content.trim().split(/\s+/).length : 0;
  const minutes = Math.ceil(words / wordsPerMinute);
  return `${minutes} min read`;
};

// @desc    Create new blog post
// @route   POST /api/blogs
// @access  Private
export const createBlog = async (req, res) => {
  try {
    const { title, summary, content, image, category, tags } = req.body;

    if (!title || !summary || !content) {
      return res.status(400).json({ message: 'Title, summary, and content are required' });
    }

    const processedTags = tags
      ? (Array.isArray(tags) ? tags : tags.split(',').map((t) => t.trim()))
      : [];

    const readTime = calculateReadTime(content);

    const blog = await Blog.create({
      title,
      summary,
      content,
      image: image || undefined,
      category: category || 'Lifestyle',
      tags: processedTags,
      author: req.user.id,
      readTime,
    });

    const populatedBlog = await Blog.findById(blog._id).populate('author', 'username avatar bio');
    res.status(201).json(populatedBlog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all blogs (with optional search, category, tag, author filters)
// @route   GET /api/blogs
// @access  Public
export const getBlogs = async (req, res) => {
  try {
    const { search, category, author, bookmarksOf } = req.query;
    const filter = {};

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
        { summary: { $regex: search, $options: 'i' } },
      ];
    }

    if (category && category !== 'All') {
      filter.category = { $regex: `^${category}$`, $options: 'i' };
    }

    if (author) {
      filter.author = author;
    }

    if (bookmarksOf) {
      const user = await User.findById(bookmarksOf);
      if (user) {
        filter._id = { $in: user.bookmarks };
      } else {
        return res.json([]);
      }
    }

    const blogs = await Blog.find(filter)
      .populate('author', 'username avatar bio')
      .sort({ createdAt: -1 });

    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single blog details by ID
// @route   GET /api/blogs/:id
// @access  Public
export const getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id)
      .populate('author', 'username avatar bio')
      .populate({
        path: 'commentsList',
        populate: { path: 'user', select: 'username avatar' },
      });

    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    res.json(blog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update blog post
// @route   PUT /api/blogs/:id
// @access  Private
export const updateBlog = async (req, res) => {
  try {
    const { title, summary, content, image, category, tags } = req.body;
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    // Check ownership
    if (blog.author.toString() !== req.user.id) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    if (title) blog.title = title;
    if (summary) blog.summary = summary;
    if (content) {
      blog.content = content;
      blog.readTime = calculateReadTime(content);
    }
    if (image !== undefined) blog.image = image;
    if (category) blog.category = category;
    if (tags) {
      blog.tags = Array.isArray(tags) ? tags : tags.split(',').map((t) => t.trim());
    }

    const updatedBlog = await blog.save();
    const populated = await Blog.findById(updatedBlog._id).populate('author', 'username avatar bio');
    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete blog post
// @route   DELETE /api/blogs/:id
// @access  Private
export const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    // Check ownership
    if (blog.author.toString() !== req.user.id) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    await Blog.deleteOne({ _id: req.params.id });
    res.json({ message: 'Blog post deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Like/Unlike a blog
// @route   PUT /api/blogs/:id/like
// @access  Private
export const toggleLikeBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    const userId = req.user.id;
    const likedIndex = blog.likes.indexOf(userId);

    if (likedIndex === -1) {
      blog.likes.push(userId);
    } else {
      blog.likes.splice(likedIndex, 1);
    }

    await blog.save();
    res.json(blog.likes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Bookmark/Unbookmark a blog
// @route   PUT /api/blogs/:id/bookmark
// @access  Private
export const toggleBookmarkBlog = async (req, res) => {
  try {
    const blogId = req.params.id;
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const bookmarkIndex = user.bookmarks.indexOf(blogId);

    if (bookmarkIndex === -1) {
      user.bookmarks.push(blogId);
    } else {
      user.bookmarks.splice(bookmarkIndex, 1);
    }

    await user.save();
    res.json(user.bookmarks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
