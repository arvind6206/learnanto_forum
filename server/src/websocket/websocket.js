const WebSocket = require('ws');
const jwt = require('jsonwebtoken');
const Post = require('../models/postModel');
const User = require('../models/userModel');

class WebSocketServer {
  constructor(server) {
    this.wss = new WebSocket.Server({ server });
    this.clients = new Map(); // userId -> WebSocket
    this.setup();
  }

  setup() {
    this.wss.on('connection', (ws, req) => {
      const token = new URLSearchParams(req.url.split('?')[1]).get('token');
      
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const userId = decoded.userId;
        
        // Store the WebSocket connection
        this.clients.set(userId, ws);
        console.log(`User ${userId} connected`);

        // Handle incoming messages
        ws.on('message', async (message) => {
          try {
            const data = JSON.parse(message);
            await this.handleMessage(userId, data);
          } catch (error) {
            console.error('Error handling message:', error);
          }
        });

        // Handle disconnection
        ws.on('close', () => {
          this.clients.delete(userId);
          console.log(`User ${userId} disconnected`);
        });

      } catch (error) {
        console.error('WebSocket authentication failed:', error);
        ws.close(1008, 'Authentication failed');
      }
    });
  }

  async handleMessage(userId, data) {
    switch (data.type) {
      case 'MARK_AS_ANSWERED':
        await this.handleMarkAsAnswered(userId, data);
        break;
      case 'AI_SUGGESTION_REQUEST':
        await this.handleAISuggestion(userId, data);
        break;
      default:
        console.log('Unknown message type:', data.type);
    }
  }

  async handleMarkAsAnswered(userId, data) {
    try {
      const { postId, replyId } = data;
      const post = await Post.findById(postId);
      
      if (!post) {
        throw new Error('Post not found');
      }

      // Check if user is the author or an instructor
      const user = await User.findById(userId);
      if (post.author.toString() !== userId && user.role !== 'instructor') {
        throw new Error('Not authorized');
      }

      // Update the post
      post.isAnswered = true;
      post.answerId = replyId;
      await post.save();

      // Notify all clients
      this.broadcast({
        type: 'POST_UPDATED',
        post: await Post.findById(postId).populate('author', 'name avatar')
      });

    } catch (error) {
      console.error('Error marking as answered:', error);
      this.sendToUser(userId, {
        type: 'ERROR',
        message: error.message
      });
    }
  }

  async handleAISuggestion(userId, data) {
    try {
      // In a real implementation, you would call an AI service here
      // This is a simplified version
      const suggestions = [
        'You might want to check our documentation on this topic.',
        'Here are some similar questions that might help: ...',
        'This answer was helpful to other users with similar questions.'
      ];
      
      this.sendToUser(userId, {
        type: 'AI_SUGGESTION_RESPONSE',
        suggestions: suggestions[Math.floor(Math.random() * suggestions.length)]
      });
    } catch (error) {
      console.error('Error generating AI suggestion:', error);
    }
  }

  // Helper methods
  broadcast(message) {
    const data = typeof message === 'string' ? message : JSON.stringify(message);
    this.wss.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(data);
      }
    });
  }

  sendToUser(userId, message) {
    const client = this.clients.get(userId);
    if (client && client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(message));
    }
  }

  notifyNewPost(post) {
    this.broadcast({
      type: 'NEW_POST',
      post
    });
  }

  notifyNewReply(postId, reply) {
    this.broadcast({
      type: 'NEW_REPLY',
      postId,
      reply
    });
  }
}

module.exports = WebSocketServer;
