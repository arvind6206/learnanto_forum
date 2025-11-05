import { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPostById, getReplies, upvotePost, deletePost } from "../api/forumApi";
import ReplyForm from "../components/ReplyForm";
import ReplyList from "../components/ReplyList";
import AIAssistant from "../components/AIAssistant";
import { FaArrowUp, FaTrash, FaEdit, FaCheck, FaTimes } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { showSuccess, showError } from "../utils/toast";
import { formatDistanceToNow } from "date-fns";

export default function PostPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [replies, setReplies] = useState([]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const loadData = useCallback(async () => {
    try {
      const [postData, replyData] = await Promise.all([
        getPostById(id),
        getReplies(id),
      ]);
      setPost(postData);
      setReplies(replyData);
    } catch (error) {
      console.error('Error loading post:', error);
      showError('Failed to load post');
    }
  }, [id]);

  const handleUpvote = async () => {
    if (!user) {
      showError('Please log in to upvote');
      return;
    }
    try {
      await upvotePost(id);
      setPost(prev => ({
        ...prev,
        upvotes: [...(prev.upvotes || []), user.id],
        voteCount: (prev.voteCount || 0) + 1
      }));
      showSuccess('Upvoted!');
    } catch (error) {
      console.error('Error upvoting:', error);
      showError('Failed to upvote');
    }
  };

  const handleDelete = async () => {
    if (!user || !post) return;
    
    try {
      setIsDeleting(true);
      await deletePost(post._id);
      showSuccess('Post deleted successfully');
      navigate('/');
    } catch (error) {
      console.error('Error deleting post:', error);
      showError('Failed to delete post');
      setIsDeleting(false);
      setShowDeleteConfirm(false);
    }
  };

  useEffect(() => {
    loadData();

    socket.on("update_replies", (newReply) => {
      if (newReply.postId === id) setReplies((prev) => [newReply, ...prev]);
    });

    return () => socket.disconnect();
  }, [id]);

  const handleNewReply = (reply) => setReplies((prev) => [reply, ...prev]);

  if (!post) return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
    </div>
  );

  const isAuthor = user && post.author && user.id === post.author._id;
  const hasUpvoted = user && post.upvotes && post.upvotes.includes(user.id);

  return (
    <div className="max-w-4xl mx-auto p-4 relative">
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{post.title}</h1>
            <div className="flex items-center text-sm text-gray-500 mb-4">
              <span>Posted by {post.author?.name || 'Anonymous'}</span>
              <span className="mx-2">•</span>
              <span>{formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}</span>
              {post.isAnswered && (
                <>
                  <span className="mx-2">•</span>
                  <span className="flex items-center text-green-600">
                    <FaCheck className="mr-1" /> Answered
                  </span>
                </>
              )}
            </div>
          </div>
          
          <div className="flex space-x-2">
            {isAuthor && (
              <>
                <button
                  onClick={() => navigate(`/edit-post/${post._id}`)}
                  className="p-2 text-gray-500 hover:text-indigo-600 transition-colors"
                  title="Edit post"
                >
                  <FaEdit />
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  className="p-2 text-gray-500 hover:text-red-600 transition-colors"
                  title="Delete post"
                  disabled={isDeleting}
                >
                  <FaTrash />
                </button>
              </>
            )}
            {showDeleteConfirm && (
              <div className="absolute right-0 top-0 mt-2 mr-2 bg-white p-4 rounded-lg shadow-lg border border-red-200 z-10">
                <p className="mb-3 text-sm text-gray-700">Are you sure you want to delete this post?</p>
                <div className="flex justify-end space-x-2">
                  <button
                    onClick={() => setShowDeleteConfirm(false)}
                    className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded"
                    disabled={isDeleting}
                  >
                    <FaTimes className="inline mr-1" /> Cancel
                  </button>
                  <button
                    onClick={handleDelete}
                    className="px-3 py-1 text-sm text-white bg-red-600 hover:bg-red-700 rounded flex items-center"
                    disabled={isDeleting}
                  >
                    {isDeleting ? (
                      <>
                        <FaSpinner className="animate-spin mr-1" /> Deleting...
                      </>
                    ) : (
                      <>
                        <FaTrash className="mr-1" /> Delete
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="prose max-w-none mb-6" dangerouslySetInnerHTML={{ __html: post.content }} />
        
        <div className="flex items-center justify-between border-t border-gray-100 pt-4">
          <button
            onClick={handleUpvote}
            className={`flex items-center space-x-1 px-3 py-1.5 rounded-full text-sm font-medium ${
              hasUpvoted 
                ? 'bg-indigo-100 text-indigo-700' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            } transition-colors`}
            disabled={!user}
          >
            <FaArrowUp className={hasUpvoted ? 'text-indigo-600' : 'text-gray-500'} />
            <span>{post.voteCount || 0} Upvotes</span>
          </button>
          
          <div className="text-sm text-gray-500">
            {replies.length} {replies.length === 1 ? 'Reply' : 'Replies'}
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Replies</h2>
        <ReplyForm postId={id} onReplyAdded={handleNewReply} />
        <ReplyList replies={replies} postAuthorId={post.author?._id} />
      </div>
      
      {/* AI Assistant Floating Button */}
      <AIAssistant postId={id} />
    </div>
  );
}
