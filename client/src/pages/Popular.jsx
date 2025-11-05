import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaFire, FaArrowUp, FaComment, FaClock } from 'react-icons/fa';
import Header from '../components/Header';
import { getPosts } from '../api/forumApi';

const Popular = () => {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPopularPosts = async () => {
      try {
        setIsLoading(true);
        // In a real app, you would call an API endpoint for popular posts
        // const data = await getPopularPosts();
        
        // For now, we'll use the regular posts and sort by upvotes
        const data = await getPosts();
        const sortedPosts = [...data].sort((a, b) => b.upvotes - a.upvotes);
        setPosts(sortedPosts);
      } catch (error) {
        console.error('Error fetching popular posts:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPopularPosts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center mb-8">
            <div className="p-3 rounded-full bg-orange-100 text-orange-600 mr-4">
              <FaFire className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Popular Discussions</h1>
              <p className="text-gray-600">Most upvoted and active discussions in the community</p>
            </div>
          </div>

          {isLoading ? (
            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-xl shadow-sm p-6 animate-pulse">
                  <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                  <div className="h-4 bg-gray-100 rounded w-full mb-2"></div>
                  <div className="h-4 bg-gray-100 rounded w-5/6"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              {posts.map((post) => (
                <Link 
                  to={`/posts/${post.id}`} 
                  key={post.id}
                  className="block bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden"
                >
                  <div className="p-6">
                    <div className="flex items-start">
                      <div className="flex-shrink-0 mr-4">
                        <div className="flex items-center justify-center h-10 w-10 rounded-full bg-indigo-100 text-indigo-600">
                          {post.author?.name?.[0] || 'U'}
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h2 className="text-xl font-semibold text-gray-900 mb-2">
                          {post.title}
                        </h2>
                        <p className="text-gray-600 mb-4 line-clamp-2">
                          {post.excerpt || post.content.substring(0, 200)}...
                        </p>
                        <div className="flex items-center text-sm text-gray-500">
                          <span className="flex items-center mr-4">
                            <FaArrowUp className="mr-1 text-green-500" />
                            {post.upvotes || 0} upvotes
                          </span>
                          <span className="flex items-center mr-4">
                            <FaComment className="mr-1 text-gray-400" />
                            {post.commentCount || 0} comments
                          </span>
                          <span className="flex items-center">
                            <FaClock className="mr-1 text-gray-400" />
                            {new Date(post.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Popular;
