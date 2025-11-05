import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useAuth } from './AuthContext';
import { showInfo } from '../utils/toast';

const WebSocketContext = createContext(null);

export const WebSocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const { user } = useAuth();

  const connect = useCallback(() => {
    if (!user?.token) return;

    const ws = new WebSocket(`ws://localhost:3001?token=${user.token}`);
    
    ws.onopen = () => {
      console.log('WebSocket Connected');
      setSocket(ws);
      setIsConnected(true);
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        switch (data.type) {
          case 'NEW_POST':
            showInfo(`New post: ${data.post.title}`);
            // You might want to update your posts list here
            break;
          case 'NEW_REPLY':
            if (data.reply.author._id !== user.id) {
              showInfo(`New reply to your post: ${data.reply.content.substring(0, 50)}...`);
            }
            break;
          case 'POST_UPDATED':
            // Update the post in your state
            break;
          default:
            console.log('Received message:', data);
        }
      } catch (error) {
        console.error('Error parsing WebSocket message:', error);
      }
    };

    ws.onclose = () => {
      console.log('WebSocket Disconnected');
      setIsConnected(false);
      // Attempt to reconnect after a delay
      setTimeout(() => connect(), 5000);
    };

    ws.onerror = (error) => {
      console.error('WebSocket Error:', error);
    };

    return () => {
      ws.close();
    };
  }, [user?.token, user?.id]);

  useEffect(() => {
    let cleanup;
    if (user?.token) {
      cleanup = connect();
    }
    return () => {
      if (cleanup) cleanup();
      if (socket) {
        socket.close();
      }
    };
  }, [user?.token, connect]);

  const markAsAnswered = async (postId, replyId) => {
    if (!socket || !isConnected) {
      showInfo('Connection lost. Please refresh the page.');
      return;
    }
    
    socket.send(JSON.stringify({
      type: 'MARK_AS_ANSWERED',
      postId,
      replyId
    }));
  };

  const requestAISuggestion = async (postId) => {
    if (!socket || !isConnected) {
      showInfo('Connection lost. Please refresh the page.');
      return null;
    }
    
    return new Promise((resolve) => {
      const handler = (event) => {
        const data = JSON.parse(event.data);
        if (data.type === 'AI_SUGGESTION_RESPONSE') {
          socket.removeEventListener('message', handler);
          resolve(data.suggestions);
        }
      };
      
      socket.addEventListener('message', handler);
      socket.send(JSON.stringify({
        type: 'AI_SUGGESTION_REQUEST',
        postId
      }));

      // Timeout after 10 seconds
      setTimeout(() => {
        socket.removeEventListener('message', handler);
        resolve(null);
      }, 10000);
    });
  };

  return (
    <WebSocketContext.Provider value={{ socket, isConnected, markAsAnswered, requestAISuggestion }}>
      {children}
    </WebSocketContext.Provider>
  );
};

export const useWebSocket = () => {
  const context = useContext(WebSocketContext);
  if (!context) {
    throw new Error('useWebSocket must be used within a WebSocketProvider');
  }
  return context;
};
