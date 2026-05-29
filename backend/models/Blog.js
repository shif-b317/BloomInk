import mongoose from 'mongoose';

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Blog title is required'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    summary: {
      type: String,
      required: [true, 'Blog summary is required'],
      trim: true,
      maxlength: [200, 'Summary cannot exceed 200 characters'],
    },
    content: {
      type: String,
      required: [true, 'Blog content is required'],
    },
    image: {
      type: String,
      default: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=800&fit=crop', // default aesthetic blog thumbnail
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      default: 'Lifestyle',
      trim: true,
    },
    tags: [
      {
        type: String,
        trim: true,
      }
    ],
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      }
    ],
    readTime: {
      type: String,
      default: '3 min read',
    }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// Virtual for comments
blogSchema.virtual('commentsList', {
  ref: 'Comment',
  localField: '_id',
  foreignField: 'blog',
});

const Blog = mongoose.model('Blog', blogSchema);
export default Blog;
