import React, { useState, useEffect, useRef } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  TextField,
  Button,
  Fab,
  Paper,
  Avatar,
  Chip,
  Divider,
  CircularProgress,
  Card,
  CardActionArea,
  CardMedia,
  CardContent
} from '@mui/material';
import {
  Close as CloseIcon,
  Send as SendIcon,
  SmartToy as BotIcon,
  Person as PersonIcon
} from '@mui/icons-material';
import axios from 'axios';

const ChatBot = ({ open, onClose, user }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      text: `Hello${user ? ' ' + user.name : ''}! I'm your Farm2Bag assistant. How can I help you today?`,
      timestamp: new Date(),
      recommendations: []
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Suggestion chips for common questions
  const suggestions = [
    'Recommend products for me',
    'Whats good for diabetes?',
    'Skincare for dry skin',
    'Weight loss products',
    'Seasonal products'
  ];

  // Scroll to bottom of chat when messages change
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      text: input,
      timestamp: new Date(),
      recommendations: []
    };

    setMessages(prevMessages => [...prevMessages, userMessage]);
    setInput('');
    setLoading(true);

    try {
      // Send user's message to the chatbot API
      const response = await axios.post('/api/chatbot', {
        message: input,
        userId: user ? user.id : null
      });

      // Add bot's response to the chat
      setMessages(prevMessages => [
        ...prevMessages,
        {
          id: prevMessages.length + 1,
          type: 'bot',
          text: response.data.message,
          timestamp: new Date(),
          recommendations: response.data.recommendations || []
        }
      ]);
    } catch (error) {
      // Handle error
      setMessages(prevMessages => [
        ...prevMessages,
        {
          id: prevMessages.length + 1,
          type: 'bot',
          text: 'Sorry, I encountered an error. Please try again later.',
          timestamp: new Date(),
          recommendations: []
        }
      ]);
      console.error('Error communicating with chatbot:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setInput(suggestion);
    
    // Submit the suggestion
    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      text: suggestion,
      timestamp: new Date(),
      recommendations: []
    };

    setMessages(prevMessages => [...prevMessages, userMessage]);
    
    // Simulate typing and response time
    setLoading(true);
    setTimeout(async () => {
      try {
        // Send suggestion to the chatbot API
        const response = await axios.post('/api/chatbot', {
          message: suggestion,
          userId: user ? user.id : null
        });

        setMessages(prevMessages => [
          ...prevMessages,
          {
            id: prevMessages.length + 1,
            type: 'bot',
            text: response.data.message,
            timestamp: new Date(),
            recommendations: response.data.recommendations || []
          }
        ]);
      } catch (error) {
        setMessages(prevMessages => [
          ...prevMessages,
          {
            id: prevMessages.length + 1,
            type: 'bot',
            text: 'Sorry, I encountered an error. Please try again later.',
            timestamp: new Date(),
            recommendations: []
          }
        ]);
      } finally {
        setLoading(false);
        setInput('');
      }
    }, 1000);
  };

  // If chat is not open, just show the floating button
  if (!open) {
    return (
      <Fab
        color="primary"
        aria-label="chat"
        className="chat-floating-button"
        onClick={onClose}
      >
        <BotIcon />
      </Fab>
    );
  }

  return (
    <>
      <Drawer
        anchor="right"
        open={open}
        onClose={onClose}
        PaperProps={{
          sx: { width: { xs: '100%', sm: 350 } }
        }}
      >
        <Box className="chat-header">
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Avatar sx={{ bgcolor: 'secondary.main', mr: 1 }}>
              <BotIcon />
            </Avatar>
            <Typography variant="h6">Farm2Bag Assistant</Typography>
          </Box>
          <IconButton color="inherit" onClick={onClose} edge="end">
            <CloseIcon />
          </IconButton>
        </Box>

        <Box className="chat-messages">
          {/* Suggestions at the beginning of the chat */}
          <Box className="recommendation-chips">
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Quick questions:
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {suggestions.map((suggestion, index) => (
                <Chip
                  key={index}
                  label={suggestion}
                  onClick={() => handleSuggestionClick(suggestion)}
                  color="primary"
                  variant="outlined"
                  clickable
                />
              ))}
            </Box>
          </Box>

          <Divider sx={{ my: 2 }} />

          {/* Chat messages */}
          {messages.map((message) => (
            <Box key={message.id} sx={{ mb: 2 }}>
              <Box
                className={message.type === 'user' ? 'user-message' : 'bot-message'}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Avatar
                    sx={{
                      width: 24,
                      height: 24,
                      mr: 1,
                      bgcolor: message.type === 'user' ? 'primary.main' : 'secondary.main'
                    }}
                  >
                    {message.type === 'user' ? <PersonIcon fontSize="small" /> : <BotIcon fontSize="small" />}
                  </Avatar>
                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                    {message.type === 'user' ? (user ? user.name : 'You') : 'Farm2Bag Assistant'}
                  </Typography>
                </Box>
                <Typography variant="body1">{message.text}</Typography>
              </Box>

              {/* Product recommendations */}
              {message.recommendations && message.recommendations.length > 0 && (
                <Box sx={{ pl: message.type === 'user' ? 0 : 2, pr: message.type === 'user' ? 2 : 0, mt: 1 }}>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    Recommended products:
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    {message.recommendations.slice(0, 3).map((product) => (
                      <Card key={product.id} sx={{ mb: 1 }}>
                        <CardActionArea component={RouterLink} to={`/product/${product.id}`}>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <CardMedia
                              component="img"
                              sx={{ width: 80, height: 80, objectFit: 'cover' }}
                              image={product.image ? `/images/${product.image}` : `https://via.placeholder.com/80?text=${product.name}`}
                              alt={product.name}
                            />
                            <CardContent sx={{ p: 1 }}>
                              <Typography variant="body2" component="div" noWrap>
                                {product.name}
                              </Typography>
                              <Typography variant="body2" color="primary" component="div">
                                ₹{product.price} / {product.unit}
                              </Typography>
                              {product.recommendationReason && (
                                <Typography variant="caption" color="text.secondary">
                                  {product.recommendationReason}
                                </Typography>
                              )}
                            </CardContent>
                          </Box>
                        </CardActionArea>
                      </Card>
                    ))}
                    {message.recommendations.length > 3 && (
                      <Button
                        size="small"
                        component={RouterLink}
                        to="/recommendations"
                        color="primary"
                      >
                        View all {message.recommendations.length} recommendations
                      </Button>
                    )}
                  </Box>
                </Box>
              )}
            </Box>
          ))}

          {/* Loading indicator */}
          {loading && (
            <Box sx={{ display: 'flex', justifyContent: 'center', my: 2 }}>
              <CircularProgress size={24} />
            </Box>
          )}

          <div ref={messagesEndRef} />
        </Box>

        <Box className="chat-input">
          <Paper
            component="form"
            sx={{
              p: '2px 4px',
              display: 'flex',
              alignItems: 'center',
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 2
            }}
          >
            <TextField
              fullWidth
              placeholder="Type your message..."
              variant="standard"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              InputProps={{ disableUnderline: true, sx: { px: 1 } }}
            />
            <IconButton color="primary" onClick={handleSend} disabled={!input.trim() || loading}>
              <SendIcon />
            </IconButton>
          </Paper>
        </Box>
      </Drawer>
    </>
  );
};

export default ChatBot;
