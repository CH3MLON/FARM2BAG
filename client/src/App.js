import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Container } from '@mui/material';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import UserProfile from './pages/UserProfile';
import ChatBot from './components/ChatBot';
import axios from 'axios';

function App() {
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    // Fetch products from the API
    const fetchProducts = async () => {
      try {
        const res = await axios.get('/api/products');
        setProducts(res.data);
        setLoading(false);
      } catch (err) {
        setError('Error loading products. Please try again later.');
        setLoading(false);
      }
    };

    // Simulate a logged-in user (for demo purposes)
    const fetchUser = async () => {
      try {
        // In a real app, this would come from authentication
        const res = await axios.get('/api/users/1');
        setUser(res.data);
      } catch (err) {
        console.error('Error loading user data', err);
      }
    };

    fetchProducts();
    fetchUser();
  }, []);

  const toggleChat = () => {
    setChatOpen(!chatOpen);
  };

  return (
    <Router>
      <div className="app">
        <Header user={user} toggleChat={toggleChat} />
        <Container maxWidth="lg" className="main-content">
          {loading ? (
            <div className="loading">Loading products...</div>
          ) : error ? (
            <div className="error">{error}</div>
          ) : (
            <Routes>
              <Route path="/" element={<Home products={products} user={user} />} />
              <Route path="/product/:id" element={<ProductDetail products={products} />} />
              <Route path="/profile" element={<UserProfile user={user} />} />
            </Routes>
          )}
        </Container>
        <ChatBot open={chatOpen} onClose={toggleChat} user={user} />
        <Footer />
      </div>
    </Router>
  );
}

export default App;
