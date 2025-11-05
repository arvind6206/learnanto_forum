import { Link } from "react-router-dom";
import { useState } from "react";
import { upvotePost } from "../api/forumApi";
import { FaArrowUp, FaComment, FaBookmark, FaShare, FaEllipsisH } from "react-icons/fa";
import { formatDistanceToNow } from "date-fns";

export default function PostCard({ post, onUpvote }) {
  const [isUpvoted, setIsUpvoted] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [voteCount, setVoteCount] = useState(post.votes || 0);

  const handleUpvote = async (e) => {
    e.preventDefault();
    try {
      const updated = await upvotePost(post._id);
      setVoteCount(updated.votes);
      setIsUpvoted(!isUpvoted);
      if (onUpvote) onUpvote(updated);
    } catch (error) {
      console.error("Error upvoting post:", error);
    }
  };

  const toggleBookmark = (e) => {
    e.preventDefault();
    setIsBookmarked(!isBookmarked);
  };

  return (
    <Link to={`/post/${post._id}`} className="block group">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden border border-gray-100 dark:border-gray-700">
        <div className="p-6">
          <div className="flex items-start">
            {/* Vote buttons */}
            <div className="flex flex-col items-center mr-4">
              <button
                onClick={handleUpvote}
                className={`p-2 rounded-md transition-colors ${isUpvoted ? 'text-orange-500' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'}`}
                aria-label="Upvote"
              >
                <FaArrowUp className={`w-5 h-5 ${isUpvoted ? 'fill-current' : ''}`} />
              </button>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 my-1">{voteCount}</span>
            </div>

            {/* Post content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 mb-2">
                <span className="font-medium text-indigo-600 dark:text-indigo-400">r/{post.category || 'discussion'}</span>
                <span className="mx-2">•</span>
                <span>Posted by u/{post.author || 'anonymous'}</span>
                <span className="mx-2">•</span>
                <span>{formatDistanceToNow(new Date(post.createdAt || new Date()), { addSuffix: true })}</span>
              </div>
              
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {post.title}
              </h3>
              
              <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3 mb-4">
                {post.content}
              </p>
              
              <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-700">
                <div className="flex items-center space-x-4 text-gray-500 dark:text-gray-400 text-sm">
                  <div className="flex items-center space-x-1">
                    <FaComment className="w-4 h-4" />
                    <span>{post.replyCount || 0} {post.replyCount === 1 ? 'Comment' : 'Comments'}</span>
                  </div>
                  <button className="flex items-center space-x-1 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    <FaShare className="w-4 h-4" />
                    <span>Share</span>
                  </button>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={toggleBookmark}
                    className={`p-2 rounded-full ${isBookmarked ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'} transition-colors`}
                    aria-label={isBookmarked ? 'Remove bookmark' : 'Save post'}
                  >
                    <FaBookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                  </button>
                  <button className="p-2 rounded-full text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                    <FaEllipsisH className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
