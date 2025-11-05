import { Link } from "react-router-dom";
import { FaSearch, FaRocket, FaUsers, FaLightbulb } from "react-icons/fa";

export default function Hero() {
  return (
    <div className="relative bg-gradient-to-r from-indigo-600 to-purple-600 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/5 to-black/20"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Welcome to Learnato Forum
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-xl text-indigo-100">
            Join a community of passionate learners and educators. Ask questions, share knowledge, and grow together.
          </p>
          
          <div className="mt-10 max-w-2xl mx-auto">
            <div className="relative rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaSearch className="h-5 w-5 text-indigo-300" aria-hidden="true" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-4 border border-transparent rounded-md text-lg placeholder-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white focus:ring-offset-indigo-600 bg-white/10 text-white"
                placeholder="Search discussions..."
              />
            </div>
          </div>
          
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/new-post"
              className="flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-indigo-700 bg-white hover:bg-indigo-50 md:py-4 md:text-lg md:px-10 transition-all duration-200 transform hover:-translate-y-0.5 hover:shadow-lg"
            >
              Create a Post
            </Link>
            <Link
              to="/categories"
              className="flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-800 bg-opacity-60 hover:bg-opacity-70 md:py-4 md:text-lg md:px-10 transition-all duration-200 transform hover:-translate-y-0.5 hover:shadow-lg"
            >
              Browse Categories
            </Link>
          </div>
        </div>
        
        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: <FaRocket className="h-8 w-8 text-indigo-600" />,
              title: "Quick Learning",
              description: "Get answers to your questions from experts in minutes, not days."
            },
            {
              icon: <FaUsers className="h-8 w-8 text-indigo-600" />,
              title: "Community Driven",
              description: "Join thousands of learners helping each other grow their knowledge."
            },
            {
              icon: <FaLightbulb className="h-8 w-8 text-indigo-600" />,
              title: "Knowledge Sharing",
              description: "Share your expertise and help others on their learning journey."
            }
          ].map((feature, index) => (
            <div key={index} className="bg-white bg-opacity-10 backdrop-blur-sm p-6 rounded-xl border border-white border-opacity-10 hover:border-opacity-20 transition-all duration-300">
              <div className="bg-white p-3 rounded-lg inline-flex items-center justify-center">
                {feature.icon}
              </div>
              <h3 className="mt-4 text-lg font-medium text-white">{feature.title}</h3>
              <p className="mt-2 text-indigo-100">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-indigo-800 to-transparent"></div>
    </div>
  );
}
