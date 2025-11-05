import { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { FaSearch, FaHashtag, FaUser, FaClock, FaArrowUp, FaComment } from 'react-icons/fa';
import { searchPosts } from '../api/forumApi';

const SearchResults = () => {
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const query = new URLSearchParams(location.search).get('q') || '';

  useEffect(() => {
    const fetchSearchResults = async () => {
      if (!query.trim()) {
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setSearchQuery(query);
      
      try {
        // In a real app, you would call your search API
        // const data = await searchPosts(query);
        
        // Simulate API call with mock data
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Mock search results
        const mockResults = [
          {
            id: '1',
            title: 'Getting started with React and TypeScript',
            content: 'Learn how to set up a new React project with TypeScript and best practices for type safety.',
            author: { username: 'reactdev', name: 'React Developer' },
            tags: ['react', 'typescript', 'frontend'],
            upvotes: 24,
            commentCount: 8,
            createdAt: '2023-04-15T10:30:00Z',
            matchType: 'title'
          },
          {
            id: '2',
            title: 'State management in 2023',
            content: 'Comparing different state management solutions for React applications, including Redux, Context API, and Zustand.',
            author: { username: 'statedude', name: 'State Master' },
            tags: ['react', 'state-management', 'redux', 'context-api'],
            upvotes: 42,
            commentCount: 15,
            createdAt: '2023-04-10T14:20:00Z',
            matchType: 'content'
          },
          {
            id: '3',
            title: 'Advanced TypeScript patterns',
            content: 'Exploring advanced TypeScript patterns that can help you write more maintainable and type-safe code.',
            author: { username: 'tsexpert', name: 'TypeScript Wizard' },
            tags: ['typescript', 'advanced', 'patterns'],
            upvotes: 18,
            commentCount: 5,
            createdAt: '2023-04-05T09:15:00Z',
            matchType: 'tag'
          },
        ].filter(post => 
          post.title.toLowerCase().includes(query.toLowerCase()) ||
          post.content.toLowerCase().includes(query.toLowerCase()) ||
          post.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
        );
        
        setResults(mockResults);
      } catch (error) {
        console.error('Error searching posts:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSearchResults();
  }, [query]);

  const highlightText = (text, highlight) => {
    if (!highlight.trim()) return text;
    
    const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
    return parts.map((part, i) => 
      part.toLowerCase() === highlight.toLowerCase() ? 
      <span key={i} className="bg-yellow-200 text-yellow-900 px-1 rounded">{part}</span> : 
      part
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Search Results for "{searchQuery}"
          </h1>
          <p className="text-gray-600">
            {results.length} {results.length === 1 ? 'result' : 'results'} found
          </p>
          
          <div className="mt-6 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FaSearch className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg bg-white shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
              placeholder="Search discussions..."
            />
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
        ) : results.length > 0 ? (
          <div className="space-y-6">
            {results.map((post) => (
              <div key={post.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-200">
                <div className="p-6">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 mr-4">
                      <div className="flex items-center justify-center h-10 w-10 rounded-full bg-indigo-100 text-indigo-600">
                        {post.author?.name?.[0] || 'U'}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center text-sm text-gray-500 mb-1">
                        <span className="flex items-center mr-3">
                          <FaUser className="mr-1 text-gray-400" />
                          {post.author?.name || 'Anonymous'}
                        </span>
                        <span className="flex items-center">
                          <FaClock className="mr-1 text-gray-400" />
                          {new Date(post.createdAt).toLocaleDateString()}
                        </span>
                        {post.matchType && (
                          <span className="ml-3 px-2 py-0.5 text-xs font-medium bg-indigo-100 text-indigo-800 rounded-full">
                            {post.matchType === 'title' ? 'Title match' : 
                             post.matchType === 'content' ? 'Content match' : 'Tag match'}
                          </span>
                        )}
                      </div>
                      
                      <Link to={`/posts/${post.id}`} className="block">
                        <h2 className="text-xl font-semibold text-gray-900 mb-2 hover:text-indigo-600 transition-colors">
                          {highlightText(post.title, searchQuery)}
                        </h2>
                        <p className="text-gray-600 mb-4">
                          {highlightText(
                            post.content.length > 200 
                              ? post.content.substring(0, 200) + '...' 
                              : post.content, 
                            searchQuery
                          )}
                        </p>
                      </Link>
                      
                      <div className="flex flex-wrap items-center justify-between mt-4">
                        <div className="flex space-x-2">
                          {post.tags?.slice(0, 3).map((tag) => (
                            <span 
                              key={tag} 
                              className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800"
                            >
                              <FaHashtag className="mr-1" />
                              {highlightText(tag, searchQuery)}
                            </span>
                          ))}
                        </div>
                        
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span className="flex items-center">
                            <FaArrowUp className="mr-1 text-green-500" />
                            {post.upvotes || 0}
                          </span>
                          <span className="flex items-center">
                            <FaComment className="mr-1 text-gray-400" />
                            {post.commentCount || 0} comments
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-gray-100 mb-4">
              <FaSearch className="h-12 w-12 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-1">No results found</h3>
            <p className="text-gray-500 max-w-md mx-auto">
              We couldn't find any discussions matching "{searchQuery}". Try different keywords or check out our trending topics.
            </p>
            <div className="mt-6">
              <Link 
                to="/popular" 
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Browse Popular Discussions
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResults;
