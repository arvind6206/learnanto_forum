import { useEffect, useState, useCallback, useContext } from "react";
import { getPosts, upvotePost as apiUpvotePost, deletePost as apiDeletePost } from "../api/forumApi";
import EnhancedPostCard from "../components/EnhancedPostCard";
import CreatePostForm from "../components/CreatePostForm";
import CommentSection from "../components/CommentSection";
import Sidebar from "../components/Sidebar";
import Hero from "../components/Hero";
import { FaFire, FaFilter, FaSearch, FaRocket, FaPlus, FaComment } from "react-icons/fa";
import io from "socket.io-client";
import { AuthContext } from "../context/AuthContext";
import { showSuccess, showError } from "../utils/toast";

const socket = io("http://localhost:3000");

// Mock function to simulate fetching posts from an API
const fetchMockPosts = async (page = 1, limit = 5) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Generate mock posts
  const mockPosts = Array.from({ length: limit }, (_, i) => {
    const postId = (page - 1) * limit + i + 1;
    return {
      id: `post-${postId}`,
      title: `Discussion #${postId}: ${['React Tips', 'JavaScript Patterns', 'CSS Tricks', 'Web Dev'][i % 4]}`,
      excerpt: `This is a sample discussion about ${['React', 'JavaScript', 'CSS', 'Web Development'][i % 4]}. Click to read more about this interesting topic.`,
      author: {
        username: `user${Math.floor(Math.random() * 1000)}`,
        name: `User ${postId}`,
        avatar: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70) + 1}`
      },
      tags: ['discussion', 'webdev', 'react', 'javascript', 'css'].slice(0, Math.floor(Math.random() * 3) + 1),
      commentCount: Math.floor(Math.random() * 50),
      readTime: Math.floor(Math.random() * 10) + 1,
      createdAt: new Date(Date.now() - Math.floor(Math.random() * 7 * 24 * 60 * 60 * 1000)).toISOString(),
      image: Math.random() > 0.7 ? `https://picsum.photos/300/200?random=${postId}` : null
    };
  });
  
  return mockPosts;
};

const POSTS_PER_PAGE = 5;

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [sortBy, setSortBy] = useState("newest");
  const [showPostForm, setShowPostForm] = useState(false);
  const [selectedPostId, setSelectedPostId] = useState(null);
  const [comments, setComments] = useState({});
  const { user } = useContext(AuthContext);

  const loadPosts = useCallback(async (pageNum = 1, isInitialLoad = true) => {
    if (isInitialLoad) {
      setIsLoading(true);
    } else {
      setIsLoadingMore(true);
    }

    try {
      // In a real app, you would call your API like this:
      // const data = await getPosts({ page: pageNum, limit: POSTS_PER_PAGE });
      
      // For now, using mock data
      const data = await fetchMockPosts(pageNum, POSTS_PER_PAGE);
      
      setPosts(prev => isInitialLoad ? data : [...prev, ...data]);
      setPage(pageNum);
      setHasMore(data.length === POSTS_PER_PAGE);
    } catch (error) {
      console.error('Error loading posts:', error);
    } finally {
      setIsLoading(false);
      setIsLoadingMore(false);
    }
  }, []);

  // Load initial posts
  useEffect(() => {
    loadPosts(1, true);

    // Set up socket listeners
    socket.on("update_posts", (newPost) => {
      setPosts(prev => [newPost, ...prev]);
    });

    return () => {
      socket.off("update_posts");
      socket.off("refresh_votes");
    };
  }, [loadPosts]);

  // Handle loading more posts
  const handleLoadMore = () => {
    if (!isLoadingMore && hasMore) {
      loadPosts(page + 1, false);
    }
  };

  const handleNewPost = (newPost) => {
    setPosts(prev => [{
      ...newPost,
      comments: [],
      upvotes: 0,
      isUpvoted: false
    }, ...prev]);
    setShowPostForm(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showSuccess('Your post has been published!');
  };

  const handleUpvote = async (postId, isUpvoted) => {
    try {
      // In a real app, you would call your API here
      // await apiUpvotePost(postId, isUpvoted);
      
      setPosts(prev => prev.map(post => {
        if (post.id === postId) {
          return {
            ...post,
            upvotes: isUpvoted ? (post.upvotes || 0) + 1 : Math.max(0, (post.upvotes || 0) - 1),
            isUpvoted
          };
        }
        return post;
      }));
    } catch (error) {
      console.error('Error upvoting post:', error);
      showError('Failed to update vote. Please try again.');
    }
  };

  const handleDeletePost = async (postId) => {
    try {
      // In a real app, you would call your API here
      // await apiDeletePost(postId);
      
      setPosts(prev => prev.filter(post => post.id !== postId));
      showSuccess('Post deleted successfully');
    } catch (error) {
      console.error('Error deleting post:', error);
      showError('Failed to delete post. Please try again.');
    }
  };

  const toggleComments = (postId) => {
    setSelectedPostId(prev => prev === postId ? null : postId);
    
    // In a real app, you would fetch comments here
    // if (!comments[postId]) {
    //   fetchCommentsForPost(postId);
    // }
  };

  const handleAddComment = (postId, newComments) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          commentCount: newComments.length
        };
      }
      return post;
    }));
  };

  const sortedPosts = [...posts].sort((a, b) => {
    if (sortBy === "newest") {
      return new Date(b.createdAt) - new Date(a.createdAt);
    } else {
      return (b.votes || 0) - (a.votes || 0);
    }
  });

  return (
    <div className="bg-gray-50 min-h-screen">
      <Hero />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Main content */}
          <div className="w-full lg:flex-1 space-y-6">
            {/* Create Post Button or Form */}
            {showPostForm ? (
              <CreatePostForm 
                onPostCreated={handleNewPost} 
                onCancel={() => setShowPostForm(false)} 
              />
            ) : (
              <button
                onClick={() => setShowPostForm(true)}
                className="w-full flex items-center justify-center px-6 py-3 border border-transparent rounded-xl shadow-sm text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
              >
                <FaPlus className="h-5 w-5 mr-2" />
                Create New Post
              </button>
            )}
            
            <div className="bg-white rounded-xl shadow-sm p-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">Latest Discussions</h2>
                <div className="flex items-center space-x-2">
                  <button className="flex items-center px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200">
                    <FaFilter className="mr-1.5" />
                    Filter
                  </button>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search discussions..."
                      className="pl-10 pr-4 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                    <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                {isLoading ? (
                  // Loading skeletons
                  <>
                    {Array(3).fill(0).map((_, index) => (
                      <div key={`skeleton-${index}`} className="bg-white rounded-xl shadow-sm p-4 animate-pulse">
                        <div className="flex">
                          <div className="h-10 w-10 rounded-full bg-gray-200"></div>
                          <div className="ml-3 flex-1">
                            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                            <div className="h-3 bg-gray-100 rounded w-1/2"></div>
                          </div>
                        </div>
                        <div className="mt-4 space-y-2">
                          <div className="h-5 bg-gray-200 rounded w-full"></div>
                          <div className="h-4 bg-gray-100 rounded w-5/6"></div>
                          <div className="h-4 bg-gray-100 rounded w-2/3"></div>
                        </div>
                      </div>
                    ))}
                  </>
                ) : posts.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    No discussions found. Be the first to start one!
                  </div>
                ) : (
                  <div className="space-y-6">
                    {posts.map((post) => ({
                      ...post,
                      author: post.author || { username: 'anonymous', name: 'Anonymous' },
                      tags: post.tags || [],
                      readTime: post.readTime || 5,
                      commentCount: post.commentCount || 0,
                      createdAt: post.createdAt || new Date().toISOString(),
                      upvotes: post.upvotes || 0,
                      isUpvoted: post.isUpvoted || false
                    })).map((post) => (
                      <div key={`post-${post.id}`} className="mb-6">
                        <EnhancedPostCard 
                          post={post}
                          currentUser={user}
                          onUpvote={handleUpvote}
                          onDelete={handleDeletePost}
                        />
                        
                        {selectedPostId === post.id && (
                          <div className="mt-2 pl-4 border-l-4 border-indigo-200">
                            <CommentSection 
                              postId={post.id}
                              comments={comments[post.id] || []}
                              currentUser={user}
                              onAddComment={(updatedComments) => handleAddComment(post.id, updatedComments)}
                              onDeleteComment={(updatedComments) => {
                                setPosts(prev => prev.map(p => 
                                  p.id === post.id 
                                    ? { ...p, commentCount: updatedComments.length }
                                    : p
                                ));
                              }}
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div> {/* Close space-y-4 div */}
              
              {!isLoading && hasMore && (
                <div className="mt-6 flex justify-center">
                  <button 
                    onClick={handleLoadMore}
                    disabled={isLoadingMore}
                    className="px-6 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {isLoadingMore ? 'Loading...' : 'Load More Discussions'}
                  </button>
                </div>
              )}
            </div>
            
            {/* Posts List */}
            <div className="mt-6 space-y-6">
              {!isLoading && posts.length > 0 ? (
                posts.map((post) => ({
                  ...post,
                  author: post.author || { username: 'anonymous', name: 'Anonymous' },
                  tags: post.tags || [],
                  readTime: post.readTime || 5,
                  commentCount: post.commentCount || 0,
                  createdAt: post.createdAt || new Date().toISOString(),
                  upvotes: post.upvotes || 0,
                  isUpvoted: post.isUpvoted || false
                })).map((post) => (
                  <div key={`post-${post.id}`} className="mb-6">
                    <EnhancedPostCard 
                      post={post}
                      currentUser={user}
                      onUpvote={handleUpvote}
                      onDelete={handleDeletePost}
                    />
                    
                    {selectedPostId === post.id && (
                      <div className="mt-2 pl-4 border-l-4 border-indigo-200">
                        <CommentSection 
                          postId={post.id}
                          comments={comments[post.id] || []}
                          currentUser={user}
                          onAddComment={(updatedComments) => handleAddComment(post.id, updatedComments)}
                          onDeleteComment={(updatedComments) => {
                            setPosts(prev => prev.map(p => 
                              p.id === post.id 
                                ? { ...p, commentCount: updatedComments.length }
                                : p
                            ));
                          }}
                        />
                      </div>
                    )}
                  </div>
                ))
              ) : null}
              
              {!hasMore && posts.length > 0 && (
                <div className="mt-6 text-center text-gray-500 text-sm">
                  You've reached the end of the discussions.
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="w-full lg:w-80 space-y-6">
            <Sidebar />
            
            {/* Popular This Week */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  <FaFire className="text-orange-500 mr-2" />
                  Popular This Week
                </h3>
              </div>
              <div className="p-4">
                {['General', 'Questions', 'Help', 'Announcements', 'Feedback', 'Tutorials'].map((category) => (
                  <a
                    key={category}
                    href={`/category/${category.toLowerCase()}`}
                    className="block px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-md mb-1 last:mb-0 transition-colors"
                  >
                    {category}
                  </a>
                ))}
              </div>
            </div>

            {/* Community Guidelines */}
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg shadow-sm border border-indigo-100 p-6">
              <div className="flex items-center mb-4">
                <div className="p-2 rounded-lg bg-indigo-100 mr-3">
                  <FaRocket className="h-5 w-5 text-indigo-600" />
                </div>
                <h3 className="text-lg font-medium text-gray-900">Community Guidelines</h3>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                Be kind and respectful to others. Keep discussions relevant and follow our community guidelines.
              </p>
              <a
                href="/guidelines"
                className="text-sm font-medium text-indigo-600 hover:text-indigo-500 transition-colors"
              >
                Read full guidelines →
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
