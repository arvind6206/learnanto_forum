import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import CreatePostForm from '../components/CreatePostForm';
import { showSuccess, showError } from '../utils/toast';

const CreatePost = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handlePostCreated = (newPost) => {
    showSuccess('Post created successfully!');
    navigate('/');
  };

  const handleCancel = () => {
    navigate(-1);
  };

  const handleSubmit = async (postData) => {
    try {
      setIsSubmitting(true);
      // In a real app, you would call your API here
      // await createPost(postData);
      
      // For now, simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockPost = {
        ...postData,
        id: `post-${Date.now()}`,
        excerpt: postData.content.length > 100 
          ? postData.content.substring(0, 100) + '...' 
          : postData.content,
        author: {
          username: 'currentUser',
          name: 'Current User',
          avatar: 'https://i.pravatar.cc/150?img=1'
        },
        commentCount: 0,
        readTime: Math.ceil(postData.content.split(' ').length / 200) || 1,
        createdAt: new Date().toISOString(),
        image: postData.imagePreview || null
      };
      
      handlePostCreated(mockPost);
    } catch (error) {
      console.error('Error creating post:', error);
      showError('Failed to create post. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <CreatePostForm 
          onPostCreated={handlePostCreated}
          onCancel={handleCancel}
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
        />
      </div>
    </div>
  );
};

export default CreatePost;
