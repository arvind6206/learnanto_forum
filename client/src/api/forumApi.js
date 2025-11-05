const API_BASE = "http://localhost:3000/api";

// -------------------- POSTS --------------------

export const getPosts = async () => {
  const res = await fetch(`${API_BASE}/posts`);
  return res.json();
};

export const getPostById = async (id) => {
  const res = await fetch(`${API_BASE}/posts/${id}`);
  return res.json();
};

export const createPost = async (data) => {
  const res = await fetch(`${API_BASE}/posts`, {
    method: "POST",
    headers: { 
      "Content-Type": "application/json",
      'Authorization': `Bearer ${localStorage.getItem('token')}`
    },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const upvotePost = async (id) => {
  const res = await fetch(`${API_BASE}/posts/${id}/upvote`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token')}`
    }
  });
  return res.json();
};

export const deletePost = async (id) => {
  const res = await fetch(`${API_BASE}/posts/${id}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token')}`
    }
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || 'Failed to delete post');
  }

  return res.json();
};

// -------------------- COMMENTS/REPLIES --------------------

export const getReplies = async (postId) => {
  const res = await fetch(`${API_BASE}/posts/${postId}/replies`);
  return res.json();
};

export const searchPosts = async (query) => {
  const res = await fetch(`${API_BASE}/search?q=${encodeURIComponent(query)}`);
  if (!res.ok) {
    throw new Error('Failed to search posts');
  }
  return res.json();
};

export const addReply = async (data) => {
  const res = await fetch(`${API_BASE}/replies`, {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token')}`
    },
    body: JSON.stringify(data)
  });
  return res.json();
};
