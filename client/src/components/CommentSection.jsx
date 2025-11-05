import { useState, useEffect } from 'react';
import { FaThumbsUp, FaReply, FaTrash, FaEdit } from 'react-icons/fa';
import { formatDistanceToNow } from 'date-fns';

const CommentSection = ({ postId, comments: initialComments = [], onAddComment, onDeleteComment, currentUser }) => {
  const [comments, setComments] = useState(initialComments);
  const [newComment, setNewComment] = useState('');
  const [replyingTo, setReplyingTo] = useState(null);
  const [editingComment, setEditingComment] = useState(null);
  const [editText, setEditText] = useState('');

  useEffect(() => {
    setComments(initialComments);
  }, [initialComments]);

  const handleAddComment = () => {
    if (!newComment.trim()) return;

    const comment = {
      id: `comment-${Date.now()}`,
      content: newComment,
      author: {
        id: currentUser?.id || 'user-1',
        name: currentUser?.name || 'Current User',
        avatar: currentUser?.avatar || 'https://i.pravatar.cc/150?img=1'
      },
      createdAt: new Date().toISOString(),
      likes: 0,
      isLiked: false,
      replies: []
    };

    if (replyingTo) {
      // Add as a reply
      const updatedComments = addReply(comments, replyingTo, comment);
      setComments(updatedComments);
      onAddComment?.(updatedComments);
    } else {
      // Add as a top-level comment
      const updatedComments = [...comments, comment];
      setComments(updatedComments);
      onAddComment?.(updatedComments);
    }

    setNewComment('');
    setReplyingTo(null);
  };

  const addReply = (commentList, targetId, newReply) => {
    return commentList.map(comment => {
      if (comment.id === targetId) {
        return {
          ...comment,
          replies: [...(comment.replies || []), newReply]
        };
      }

      if (comment.replies?.length) {
        return {
          ...comment,
          replies: addReply(comment.replies, targetId, newReply)
        };
      }

      return comment;
    });
  };

  const handleDeleteComment = (commentId) => {
    const updatedComments = removeComment(comments, commentId);
    setComments(updatedComments);
    onDeleteComment?.(updatedComments);
  };

  const removeComment = (commentList, targetId) => {
    return commentList.reduce((acc, comment) => {
      if (comment.id === targetId) {
        return acc; // Skip this comment (delete it)
      }

      if (comment.replies?.length) {
        return [...acc, {
          ...comment,
          replies: removeComment(comment.replies, targetId)
        }];
      }

      return [...acc, comment];
    }, []);
  };

  const handleLikeComment = (commentId) => {
    const updatedComments = toggleLike(comments, commentId);
    setComments(updatedComments);
  };

  const toggleLike = (commentList, targetId) => {
    return commentList.map(comment => {
      if (comment.id === targetId) {
        return {
          ...comment,
          likes: comment.isLiked ? comment.likes - 1 : comment.likes + 1,
          isLiked: !comment.isLiked
        };
      }

      if (comment.replies?.length) {
        return {
          ...comment,
          replies: toggleLike(comment.replies, targetId)
        };
      }

      return comment;
    });
  };

  const startEditing = (comment) => {
    setEditingComment(comment.id);
    setEditText(comment.content);
  };

  const handleUpdateComment = () => {
    if (!editText.trim() || !editingComment) return;

    const updatedComments = updateCommentText(comments, editingComment, editText);
    setComments(updatedComments);
    onAddComment?.(updatedComments);
    setEditingComment(null);
    setEditText('');
  };

  const updateCommentText = (commentList, targetId, newText) => {
    return commentList.map(comment => {
      if (comment.id === targetId) {
        return {
          ...comment,
          content: newText
        };
      }

      if (comment.replies?.length) {
        return {
          ...comment,
          replies: updateCommentText(comment.replies, targetId, newText)
        };
      }

      return comment;
    });
  };

  const renderComments = (commentList, depth = 0) => {
    return commentList.map(comment => (
      <div 
        key={comment.id} 
        className={`mt-4 ${depth > 0 ? 'ml-6 pl-4 border-l-2 border-gray-200' : ''}`}
      >
        <div className="flex items-start">
          <img 
            src={comment.author.avatar} 
            alt={comment.author.name} 
            className="h-8 w-8 rounded-full mr-3 mt-1"
          />
          <div className="flex-1">
            <div className="bg-gray-50 rounded-lg p-3">
              <div className="flex items-center justify-between">
                <span className="font-medium text-sm">{comment.author.name}</span>
                <span className="text-xs text-gray-500">
                  {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                </span>
              </div>
              
              {editingComment === comment.id ? (
                <div className="mt-2">
                  <textarea
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="w-full p-2 border rounded-md"
                    rows="3"
                  />
                  <div className="flex justify-end space-x-2 mt-2">
                    <button 
                      onClick={() => setEditingComment(null)}
                      className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800"
                    >
                      Cancel
                    </button>
                    <button 
                      onClick={handleUpdateComment}
                      className="px-3 py-1 text-sm bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                    >
                      Update
                    </button>
                  </div>
                </div>
              ) : (
                <p className="mt-1 text-sm text-gray-700">{comment.content}</p>
              )}
              
              <div className="flex items-center mt-2 space-x-4 text-xs">
                <button 
                  onClick={() => handleLikeComment(comment.id)}
                  className={`flex items-center ${comment.isLiked ? 'text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  <FaThumbsUp className="mr-1" />
                  <span>{comment.likes || ''}</span>
                </button>
                <button 
                  onClick={() => setReplyingTo(comment.id)}
                  className="text-gray-500 hover:text-gray-700 flex items-center"
                >
                  <FaReply className="mr-1" /> Reply
                </button>
                {currentUser?.id === comment.author?.id && (
                  <>
                    <button 
                      onClick={() => startEditing(comment)}
                      className="text-gray-500 hover:text-gray-700 flex items-center"
                    >
                      <FaEdit className="mr-1" /> Edit
                    </button>
                    <button 
                      onClick={() => handleDeleteComment(comment.id)}
                      className="text-red-500 hover:text-red-700 flex items-center"
                    >
                      <FaTrash className="mr-1" /> Delete
                    </button>
                  </>
                )}
              </div>
            </div>
            
            {replyingTo === comment.id && (
              <div className="mt-3 ml-2">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Write your reply..."
                  className="w-full p-2 text-sm border rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  rows="2"
                />
                <div className="flex justify-end space-x-2 mt-2">
                  <button 
                    onClick={() => setReplyingTo(null)}
                    className="px-3 py-1 text-xs text-gray-600 hover:text-gray-800"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={handleAddComment}
                    className="px-3 py-1 text-xs bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                  >
                    Reply
                  </button>
                </div>
              </div>
            )}
            
            {comment.replies?.length > 0 && renderComments(comment.replies, depth + 1)}
          </div>
        </div>
      </div>
    ));
  };

  return (
    <div className="mt-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">
        {comments.length} {comments.length === 1 ? 'Comment' : 'Comments'}
      </h3>
      
      <div className="mb-6">
        <textarea
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Add a comment..."
          className="w-full p-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          rows="3"
        />
        <div className="flex justify-end mt-2">
          <button
            onClick={handleAddComment}
            disabled={!newComment.trim()}
            className={`px-4 py-2 text-sm font-medium text-white rounded-md ${!newComment.trim() ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'}`}
          >
            Post Comment
          </button>
        </div>
      </div>
      
      <div className="space-y-4">
        {comments.length > 0 ? (
          renderComments(comments)
        ) : (
          <p className="text-sm text-gray-500 text-center py-4">No comments yet. Be the first to comment!</p>
        )}
      </div>
    </div>
  );
};

export default CommentSection;
