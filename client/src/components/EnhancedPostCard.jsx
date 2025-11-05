import { Link } from 'react-router-dom';
import { FaRegComment, FaBookmark, FaShare, FaEllipsisH, FaThumbsUp, FaRegThumbsUp, FaTrash, FaEdit } from 'react-icons/fa';
import { formatDistanceToNow } from 'date-fns';
import { useState } from 'react';
import { showSuccess, showError } from '../utils/toast';

const EnhancedPostCard = ({ 
  post, 
  onUpvote, 
  onDelete, 
  currentUser,
  showActions = true
}) => {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [isUpvoted, setIsUpvoted] = useState(post.isUpvoted || false);
  const [upvoteCount, setUpvoteCount] = useState(post.upvotes || 0);
  
  const handleUpvote = async () => {
    try {
      const newUpvotedState = !isUpvoted;
      setIsUpvoted(newUpvotedState);
      setUpvoteCount(prev => newUpvotedState ? prev + 1 : prev - 1);
      
      // In a real app, you would call your API here
      // await upvotePost(post.id, newUpvotedState);
      
      if (onUpvote) {
        onUpvote(post.id, newUpvotedState);
      }
      
      showSuccess(newUpvotedState ? 'Post upvoted!' : 'Upvote removed');
    } catch (error) {
      // Revert on error
      setIsUpvoted(!isUpvoted);
      setUpvoteCount(prev => isUpvoted ? prev - 1 : prev + 1);
      showError('Failed to update vote. Please try again.');
    }
  };
  
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      onDelete?.(post.id);
    }
  };
  
  const canEditDelete = currentUser && 
    (currentUser.id === post.author?.id || currentUser.role === 'admin');

  // Set default values for post properties
  const {
    id = `post-${Math.random().toString(36).substr(2, 9)}`,
    title = 'Untitled Post',
    excerpt = 'No content available',
    author = { username: 'anonymous', name: 'Anonymous', avatar: null },
    tags = [],
    image = null,
    commentCount = 0,
    readTime = 5,
    createdAt = new Date().toISOString()
  } = post;

  // Format date
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  // Format number (e.g., 1200 -> 1.2k)
  const formatNumber = (num) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'k';
    }
    return num;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden transition-all duration-200 hover:shadow-md relative">
      {showActions && canEditDelete && (
        <div className="absolute top-3 right-3 z-10">
          <button 
            onClick={() => setShowOptions(!showOptions)}
            className="p-1.5 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100"
          >
            <FaEllipsisH className="h-4 w-4" />
          </button>
          
          {showOptions && (
            <div className="absolute right-0 mt-1 w-40 bg-white rounded-md shadow-lg py-1 z-20">
              <button
                onClick={() => {
                  // Handle edit
                  setShowOptions(false);
                }}
                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
              >
                <FaEdit className="mr-2 text-gray-500" />
                Edit Post
              </button>
              <button
                onClick={() => {
                  handleDelete();
                  setShowOptions(false);
                }}
                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center"
              >
                <FaTrash className="mr-2" />
                Delete Post
              </button>
            </div>
          )}
        </div>
      )}
      {/* Post Header */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Link to={`/user/${author.username}`} className="flex-shrink-0">
              {author.avatar ? (
                <img
                  className="h-10 w-10 rounded-full object-cover"
                  src={author.avatar}
                  alt={author.name}
                />
              ) : (
                <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-medium">
                  {author.name ? author.name.charAt(0).toUpperCase() : 'A'}
                </div>
              )}
            </Link>
            <div>
              <Link to={`/user/${author.username}`} className="block font-medium text-gray-900 hover:text-indigo-600">
                {author.name}
              </Link>
              <span className="text-sm text-gray-500">
                {formatDate(createdAt)} • {readTime} min read
              </span>
            </div>
          </div>
          <div className="relative">
          </div>
        </div>
      </div>

      {/* Post Content */}
      <div className="p-4">
        <div className="flex">
          <div className="flex-1 min-w-0">
            <h2 className="text-xl font-bold text-gray-900 leading-snug">
              <Link to={`/posts/${id}`} className="hover:text-indigo-600">
                {title}
              </Link>
            </h2>
            <p className="mt-2 text-gray-600 line-clamp-2">
              {excerpt}
            </p>
            
            {/* Tags */}
            <div className="mt-3 flex flex-wrap gap-2">
              {tags && tags.length > 0 && tags.slice(0, 3).map((tag) => (
                <Link
                  key={tag}
                  to={`/tags/${tag}`}
                  className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800 hover:bg-indigo-200"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>
          
          {image && (
            <div className="ml-6 flex-shrink-0">
              <img
                className="h-24 w-24 rounded-lg object-cover"
                src={image}
                alt="Post thumbnail"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
          )}
        </div>
      </div>

      {/* Post Footer */}
      <div className="px-4 py-3 bg-gray-50 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button 
            onClick={handleUpvote}
            className={`flex items-center ${isUpvoted ? 'text-indigo-600' : 'text-gray-500 hover:text-indigo-600'}`}
          >
            {isUpvoted ? (
              <FaThumbsUp className="mr-1" />
            ) : (
              <FaRegThumbsUp className="mr-1" />
            )}
            <span className="text-sm">{upvoteCount}</span>
          </button>
          
          <button className="flex items-center text-gray-500 hover:text-indigo-600">
            <FaRegComment className="mr-1" />
            <span className="text-sm">{post.commentCount || 0}</span>
          </button>
          
          <button 
            onClick={() => setIsBookmarked(!isBookmarked)}
            className={`${isBookmarked ? 'text-yellow-500' : 'text-gray-400 hover:text-yellow-500'}`}
          >
            <FaBookmark />
          </button>
          
          <button className="text-gray-400 hover:text-indigo-500">
            <FaShare />
          </button>
        </div>
        
        <div className="flex items-center">
          <button
            className="text-gray-400 hover:text-indigo-600 p-2 rounded-full hover:bg-indigo-50"
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark'}
            onClick={() => setIsBookmarked(!isBookmarked)}
          >
            {isBookmarked ? <FaBookmark className="text-indigo-600" /> : <FaBookmark />}
          </button>
          
          <button className="ml-1 bg-indigo-600 text-white text-sm font-medium px-3 py-1.5 rounded-md hover:bg-indigo-700 transition-colors">
            Read More
          </button>
        </div>
      </div>
    </div>
  );
};

export default EnhancedPostCard;
