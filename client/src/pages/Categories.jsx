import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaHashtag, FaChevronRight, FaLayerGroup } from 'react-icons/fa';
import Header from '../components/Header';

const Categories = () => {
  const [categories, setCategories] = useState([
    { id: 'programming', name: 'Programming', count: 128, description: 'Discussions about programming languages, frameworks, and tools' },
    { id: 'web-development', name: 'Web Development', count: 89, description: 'Frontend, backend, and full-stack web development discussions' },
    { id: 'mobile', name: 'Mobile Development', count: 67, description: 'iOS, Android, and cross-platform mobile development' },
    { id: 'data-science', name: 'Data Science', count: 54, description: 'Machine learning, AI, data analysis, and visualization' },
    { id: 'devops', name: 'DevOps & Cloud', count: 42, description: 'Infrastructure, CI/CD, and cloud platforms' },
    { id: 'career', name: 'Career & Education', count: 76, description: 'Job advice, learning resources, and career growth' },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  // In a real app, you would fetch categories from an API
  // useEffect(() => {
  //   const fetchCategories = async () => {
  //     setIsLoading(true);
  //     try {
  //       const data = await getCategories();
  //       setCategories(data);
  //     } catch (error) {
  //       console.error('Error fetching categories:', error);
  //     } finally {
  //       setIsLoading(false);
  //     }
  //   };
  //   fetchCategories();
  // }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center mb-8">
            <div className="p-3 rounded-full bg-indigo-100 text-indigo-600 mr-4">
              <FaLayerGroup className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Categories</h1>
              <p className="text-gray-600">Browse discussions by topic</p>
            </div>
          </div>

          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="bg-white rounded-xl shadow-sm p-6 animate-pulse">
                  <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
                  <div className="h-4 bg-gray-100 rounded w-full mb-2"></div>
                  <div className="h-4 bg-gray-100 rounded w-5/6"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  to={`/category/${category.id}`}
                  className="block bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden group"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center">
                          <FaHashtag className="text-indigo-500 mr-2" />
                          <h2 className="text-xl font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">
                            {category.name}
                          </h2>
                        </div>
                        <p className="mt-2 text-gray-600">{category.description}</p>
                      </div>
                      <div className="flex items-center">
                        <span className="px-3 py-1 bg-gray-100 text-gray-600 text-sm font-medium rounded-full">
                          {category.count} discussions
                        </span>
                        <FaChevronRight className="ml-2 text-gray-400 group-hover:text-indigo-500 transition-colors" />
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

export default Categories;
