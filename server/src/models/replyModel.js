const mongoose = require('mongoose');

const replySchema = new mongoose.Schema({
  content: {
    type: String,
    required: [true, 'A reply must have content'],
    trim: true,
    maxlength: [10000, 'A reply must be less than 10000 characters']
  },
  post: {
    type: mongoose.Schema.ObjectId,
    ref: 'Post',
    required: [true, 'A reply must belong to a post']
  },
  author: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: [true, 'A reply must have an author']
  },
  parentReply: {
    type: mongoose.Schema.ObjectId,
    ref: 'Reply',
    default: null
  },
  upvotes: [{
    type: mongoose.Schema.ObjectId,
    ref: 'User'
  }],
  downvotes: [{
    type: mongoose.Schema.ObjectId,
    ref: 'User'
  }],
  isSolution: {
    type: Boolean,
    default: false
  },
  // For AI suggestions and search
  searchVector: {
    type: String,
    select: false
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Index for search
replySchema.index({ content: 'text' });

// Virtual populate for nested replies
replySchema.virtual('replies', {
  ref: 'Reply',
  foreignField: 'parentReply',
  localField: '_id'
});

// Calculate vote count
replySchema.virtual('voteCount').get(function() {
  return this.upvotes.length - this.downvotes.length;
});

// Pre-find hooks to populate author and replies
replySchema.pre(/^find/, function(next) {
  this.populate({
    path: 'author',
    select: 'name avatar role'
  }).populate({
    path: 'replies',
    options: { sort: { createdAt: 1 } },
    populate: {
      path: 'author',
      select: 'name avatar role'
    }
  });
  
  next();
});

// Update post's lastActivity when a new reply is added
replySchema.post('save', async function(doc) {
  const Post = mongoose.model('Post');
  await Post.findByIdAndUpdate(doc.post, { lastActivity: Date.now() });
  
  // Notify via WebSocket
  const post = await Post.findById(doc.post).populate('author', 'name avatar');
  const io = require('../app').io;
  if (io) {
    io.notifyNewReply(doc.post, {
      ...doc.toObject(),
      author: doc.author
    });
  }
});

const Reply = mongoose.model('Reply', replySchema);

module.exports = Reply;
