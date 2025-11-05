import { useState } from 'react';
import { FaTimes, FaImage, FaPaperPlane } from 'react-icons/fa';
import { createPost } from '../api/forumApi';
import { showSuccess, showError } from '../utils/toast';

const CreatePostForm = ({ onPostCreated, onCancel }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState('');

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!title.trim() || !content.trim()) {
      showError('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('content', content);
      formData.append('tags', tags);
      if (image) {
        formData.append('image', image);
      }

      // In a real app, you would call your API like this:
      // const newPost = await createPost(formData);
      
      // For now, using mock data
      const mockPost = {
        id: `post-${Date.now()}`,
        title,
        excerpt: content.length > 100 ? content.substring(0, 100) + '...' : content,
        content,
        author: {
          username: 'currentUser',
          name: 'Current User',
          avatar: 'https://i.pravatar.cc/150?img=1'
        },
        tags: tags.split(',').map(tag => tag.trim()).filter(tag => tag),
        commentCount: 0,
        readTime: Math.ceil(content.split(' ').length / 200) || 1,
        createdAt: new Date().toISOString(),
        image: imagePreview
      };

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      onPostCreated(mockPost);
      showSuccess('Post created successfully!');
      
      // Reset form
      setTitle('');
      setContent('');
      setTags('');
      setImage(null);
      setImagePreview('');
      
    } catch (error) {
      console.error('Error creating post:', error);
      showError('Failed to create post. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-medium text-gray-900">Create a New Post</h3>
        <button
          onClick={onCancel}
          className="text-gray-400 hover:text-gray-500"
          disabled={isSubmitting}
        >
          <FaTimes className="h-5 w-5" />
        </button>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
            Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Enter a descriptive title"
            disabled={isSubmitting}
            required
          />
        </div>
        
        <div className="mb-4">
          <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-1">
            Content <span className="text-red-500">*</span>
          </label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={6}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Write your post content here..."
            disabled={isSubmitting}
            required
          />
        </div>
        
        <div className="mb-4">
          <label htmlFor="tags" className="block text-sm font-medium text-gray-700 mb-1">
            Tags
          </label>
          <input
            type="text"
            id="tags"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="comma, separated, tags"
            disabled={isSubmitting}
          />
          <p className="mt-1 text-xs text-gray-500">Separate tags with commas</p>
        </div>
        
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Cover Image (optional)
          </label>
          <div className="mt-1 flex items-center">
            <label
              className={`inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${isSubmitting ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <FaImage className="h-4 w-4 mr-2 text-gray-500" />
              {image ? 'Change Image' : 'Upload Image'}
              <input
                type="file"
                className="sr-only"
                onChange={handleImageChange}
                accept="image/*"
                disabled={isSubmitting}
              />
            </label>
            {image && (
              <button
                type="button"
                onClick={() => {
                  setImage(null);
                  setImagePreview('');
                }}
                className="ml-2 px-3 py-2 text-sm text-red-600 hover:text-red-800"
                disabled={isSubmitting}
              >
                Remove
              </button>
            )}
          </div>
          {imagePreview && (
            <div className="mt-2">
              <img
                src={imagePreview}
                alt="Preview"
                className="h-40 w-full object-cover rounded-md"
              />
            </div>
          )}
        </div>
        
        <div className="flex justify-end space-x-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting || !title.trim() || !content.trim()}
            className={`inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${(isSubmitting || !title.trim() || !content.trim()) ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {isSubmitting ? (
              'Publishing...'
            ) : (
              <>
                <FaPaperPlane className="-ml-1 mr-2 h-4 w-4" />
                Publish Post
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreatePostForm;
