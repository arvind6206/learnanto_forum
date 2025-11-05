import { Link } from 'react-router-dom';
import { FaFire, FaHistory, FaStar, FaRegCommentDots } from 'react-icons/fa';

const suggestedTopics = [
  { id: 1, name: 'Getting Started', slug: 'getting-started', posts: 1243 },
  { id: 2, name: 'Tutorials', slug: 'tutorials', posts: 856 },
  { id: 3, name: 'Announcements', slug: 'announcements', posts: 423 },
  { id: 4, name: 'Feedback', slug: 'feedback', posts: 312 },
  { id: 5, name: 'Questions', slug: 'questions', posts: 1298 },
];

const recentDiscussions = [
  { 
    id: 1, 
    title: 'How to optimize React performance?', 
    author: 'sarah_dev',
    time: '2h ago',
    replies: 24,
    views: '1.2k',
    category: 'React'
  },
  { 
    id: 2, 
    title: 'Best practices for state management in 2025', 
    author: 'mike_coder',
    time: '5h ago',
    replies: 18,
    views: '987',
    category: 'JavaScript'
  },
  { 
    id: 3, 
    title: 'Tailwind CSS tips and tricks', 
    author: 'designer_alex',
    time: '1d ago',
    replies: 32,
    views: '2.1k',
    category: 'CSS'
  },
];

const Sidebar = () => {
  return (
    <div className="space-y-6">
      {/* Suggested Topics */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <FaFire className="text-orange-500 mr-2" />
            Trending Topics
          </h3>
        </div>
        <div className="p-4 space-y-3">
          {suggestedTopics.map((topic) => (
            <Link
              key={topic.id}
              to={`/topics/${topic.slug}`}
              className="flex items-center justify-between p-3 rounded-lg hover:bg-indigo-50 transition-colors duration-200 group"
            >
              <span className="font-medium text-gray-800 group-hover:text-indigo-600">{topic.name}</span>
              <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                {topic.posts.toLocaleString()}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Discussions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <FaRegCommentDots className="text-blue-500 mr-2" />
            Active Discussions
          </h3>
        </div>
        <div className="divide-y divide-gray-100">
          {recentDiscussions.map((discussion) => (
            <Link
              key={discussion.id}
              to={`/discussion/${discussion.id}`}
              className="block p-4 hover:bg-gray-50 transition-colors duration-150"
            >
              <div className="flex items-start">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{discussion.title}</p>
                  <div className="flex items-center mt-1 text-xs text-gray-500 space-x-3">
                    <span>by @{discussion.author}</span>
                    <span>•</span>
                    <span>{discussion.time}</span>
                  </div>
                </div>
                <div className="ml-4 flex-shrink-0">
                  <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                    {discussion.category}
                  </div>
                </div>
              </div>
              <div className="mt-2 flex items-center text-xs text-gray-500 space-x-4">
                <span className="flex items-center">
                  <FaRegCommentDots className="mr-1" />
                  {discussion.replies} replies
                </span>
                <span>•</span>
                <span>{discussion.views} views</span>
              </div>
            </Link>
          ))}
        </div>
        <div className="px-4 py-3 bg-gray-50 text-right text-sm">
          <Link to="/discussions" className="font-medium text-indigo-600 hover:text-indigo-500">
            View all discussions →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
