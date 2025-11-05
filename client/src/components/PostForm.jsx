import { useState, useRef } from "react";
import { createPost } from "../api/forumApi";
import { FaPaperclip, FaTimes, FaHashtag, FaBold, FaItalic, FaListUl, FaListOl } from "react-icons/fa";

export default function PostForm({ onPostCreated, onCancel }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);

  const categories = [
    { id: 'general', name: 'General' },
    { id: 'question', name: 'Question' },
    { id: 'discussion', name: 'Discussion' },
    { id: 'announcement', name: 'Announcement' },
    { id: 'help', name: 'Help' },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    
    if (!title.trim()) {
      setError("Please enter a title");
      return;
    }
    
    if (!content.trim()) {
      setError("Please enter some content");
      return;
    }

    try {
      setIsSubmitting(true);
      const postData = { 
        title: title.trim(), 
        content: content.trim(),
        category: category || 'general'
      };
      
      const newPost = await createPost(postData);
      setTitle("");
      setContent("");
      setCategory("");
      setSelectedFile(null);
      onPostCreated(newPost);
    } catch (err) {
      console.error("Error creating post:", err);
      setError("Failed to create post. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        setError("File size should be less than 5MB");
        return;
      }
      setSelectedFile(file);
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const formatText = (format) => {
    const textarea = document.getElementById('post-content');
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = content.substring(start, end);
    let newText = content;
    
    switch (format) {
      case 'bold':
        newText = `${content.substring(0, start)}**${selectedText}**${content.substring(end)}`;
        break;
      case 'italic':
        newText = `${content.substring(0, start)}*${selectedText}*${content.substring(end)}`;
        break;
      case 'list':
        newText = `${content}\n- List item`;
        break;
      case 'numbered':
        newText = `${content}\n1. Numbered item`;
        break;
      case 'code':
        newText = `${content}\n\`\`\`\nCode here\n\`\`\``;
        break;
      default:
        break;
    }
    
    setContent(newText);
    // Set focus back to the textarea
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start, end);
    }, 0);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300">
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Create Post</h2>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
              aria-label="Close"
            >
              <FaTimes className="h-5 w-5" />
            </button>
          )}
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 p-4 rounded">
              <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
            </div>
          )}
          
          <div>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="block w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500 text-sm"
              required
            >
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <input
              type="text"
              placeholder="Title"
              className="block w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500 text-lg font-medium"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={120}
            />
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400 text-right">
              {title.length}/120 characters
            </p>
          </div>
          
          <div className="relative">
            <div className="flex items-center space-x-1 mb-2 bg-gray-50 dark:bg-gray-700 p-2 rounded-t-lg border border-b-0 border-gray-200 dark:border-gray-600">
              <button
                type="button"
                onClick={() => formatText('bold')}
                className="p-1.5 rounded hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300"
                title="Bold"
              >
                <FaBold className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => formatText('italic')}
                className="p-1.5 rounded hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300"
                title="Italic"
              >
                <FaItalic className="h-4 w-4" />
              </button>
              <div className="h-5 w-px bg-gray-300 dark:bg-gray-600 mx-1"></div>
              <button
                type="button"
                onClick={() => formatText('list')}
                className="p-1.5 rounded hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300"
                title="Bullet List"
              >
                <FaListUl className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => formatText('numbered')}
                className="p-1.5 rounded hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300"
                title="Numbered List"
              >
                <FaListOl className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => formatText('code')}
                className="p-1.5 rounded hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300"
                title="Code Block"
              >
                <FaHashtag className="h-4 w-4" />
              </button>
            </div>
            
            <textarea
              id="post-content"
              placeholder="What's on your mind?"
              className="block w-full rounded-b-lg border-t-0 border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500 min-h-[120px]"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Markdown is supported
            </p>
          </div>
          
          <div>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
              id="file-upload"
              accept="image/*,.pdf,.doc,.docx"
            />
            <label
              htmlFor="file-upload"
              className="inline-flex items-center px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 cursor-pointer"
            >
              <FaPaperclip className="h-4 w-4 mr-2" />
              {selectedFile ? selectedFile.name : 'Attach a file'}
            </label>
            {selectedFile && (
              <button
                type="button"
                onClick={removeFile}
                className="ml-2 p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                aria-label="Remove file"
              >
                <FaTimes className="h-4 w-4" />
              </button>
            )}
          </div>
          
          <div className="flex items-center justify-between pt-2">
            <div className="text-sm text-gray-500 dark:text-gray-400">
              <p>Be respectful and follow the community guidelines</p>
            </div>
            <div className="flex space-x-3">
              {onCancel && (
                <button
                  type="button"
                  onClick={onCancel}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Cancel
                </button>
              )}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {isSubmitting ? 'Posting...' : 'Post'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
