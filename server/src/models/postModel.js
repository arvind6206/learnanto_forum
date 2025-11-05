const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'A post must have a title'],
    trim: true,
    maxlength: [200, 'A post title must have less or equal than 200 characters'],
    minlength: [10, 'A post title must have more or equal than 10 characters']
  },
  content: {
    type: String,
    required: [true, 'A post must have content'],
    trim: true
  },
  author: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: [true, 'A post must belong to an author']
  },
  tags: [{
    type: String,
    trim: true
  }],
  upvotes: [{
    type: mongoose.Schema.ObjectId,
    ref: 'User'
  }],
  downvotes: [{
    type: mongoose.Schema.ObjectId,
    ref: 'User'
  }],
  isAnswered: {
    type: Boolean,
    default: false
  },
  answerId: {
    type: mongoose.Schema.ObjectId,
    ref: 'Reply'
  },
  views: {
    type: Number,
    default: 0
  },
  lastActivity: {
    type: Date,
    default: Date.now
  },
  isPinned: {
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

// Virtual populate replies
postSchema.virtual('replies', {
  ref: 'Reply',
  foreignField: 'post',
  localField: '_id'
});

// Index for search
postSchema.index({ title: 'text', content: 'text', tags: 'text' });

// Update lastActivity when post is updated
postSchema.pre('save', function(next) {
  this.lastActivity = Date.now();
  next();
});

// Calculate vote count
postSchema.virtual('voteCount').get(function() {
  return this.upvotes.length - this.downvotes.length;
});

// Calculate reply count
postSchema.virtual('replyCount', {
  ref: 'Reply',
  localField: '_id',
  foreignField: 'post',
  count: true
});

// Pre-find hooks to populate author
postSchema.pre(/^find/, function(next) {
  this.populate({
    path: 'author',
    select: 'name avatar role'
  });
  
  if (this.answerId) {
    this.populate({
      path: 'answerId',
      select: 'content author createdAt',
      populate: {
        path: 'author',
        select: 'name avatar'
      }
    });
  }
  
  next();
});

const Post = mongoose.model('Post', postSchema);

module.exports = Post;
