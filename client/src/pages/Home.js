import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Typography, 
  Container, 
  Grid, 
  Button, 
  Paper,
  Chip,
  Divider,
  Card,
  CardContent,
  CardMedia
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import RecommendationSection from '../components/RecommendationSection';
import ProductCard from '../components/ProductCard';
import axios from 'axios';

// Icons
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import VerifiedIcon from '@mui/icons-material/Verified';
import FavoriteIcon from '@mui/icons-material/Favorite';

const Home = ({ products, user }) => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [seasonalProducts, setSeasonalProducts] = useState([]);
  const [healthRecommendations, setHealthRecommendations] = useState([]);
  const [dietRecommendations, setDietRecommendations] = useState([]);
  const [professionRecommendations, setProfessionRecommendations] = useState([]);
  const [cosmeticRecommendations, setCosmeticRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    // Set featured products initially from the full products list
    if (products && products.length > 0) {
      // Pick some products as featured (could be random or based on ratings)
      setFeaturedProducts(products.slice(0, 4));
      setLoading(false);
    }
    
    // Fetch personalized recommendations if user is logged in
    if (user) {
      fetchRecommendations();
    }
  }, [products, user]);
  
  const fetchRecommendations = async () => {
    try {
      // Fetch seasonal recommendations
      const seasonalRes = await axios.get('/api/recommendations/seasonal');
      setSeasonalProducts(seasonalRes.data);
      
      // Fetch health recommendations based on user profile
      if (user && user.healthProfile) {
        const healthRes = await axios.get(`/api/recommendations/health/${user.id}`);
        setHealthRecommendations(healthRes.data);
        
        // Fetch diet recommendations based on user BMI
        const dietRes = await axios.get(`/api/recommendations/diet/${user.id}`);
        setDietRecommendations(dietRes.data);
      }
      
      // Fetch profession-based recommendations
      if (user && user.profession) {
        const professionRes = await axios.get(`/api/recommendations/profession/${user.id}`);
        setProfessionRecommendations(professionRes.data);
      }
      
      // Fetch cosmetic recommendations based on user skin type
      if (user && user.skinType) {
        const cosmeticRes = await axios.get(`/api/recommendations/cosmetic/${user.id}`);
        setCosmeticRecommendations(cosmeticRes.data);
      }
    } catch (error) {
      console.error('Error fetching recommendations:', error);
    }
  };

  const categories = [
    { id: 'pulses', name: 'Pulses & Lentils', image: 'pulses.jpg' },
    { id: 'grains', name: 'Grains', image: 'grains.jpg' },
    { id: 'spices', name: 'Spices', image: 'spices.jpg' },
    { id: 'oils', name: 'Cold-Pressed Oils', image: 'A_collection_of_oil_bottles,_including_olive_oil,_.jpg' },
    { id: 'cosmetics', name: 'Natural Cosmetics', image: 'A_collection_of_natural_cosmetic_products,_includi.jpg' },
    { id: 'snacks', name: 'Healthy Snacks', image: 'A_variety_of_healthy_snacks_including_dried_fruits.jpg' }
  ];

  const benefits = [
    {
      icon: <LocalShippingIcon fontSize="large" color="primary" />,
      title: 'Farm to Doorstep',
      description: 'Products delivered directly from farms to your home, ensuring maximum freshness.'
    },
    {
      icon: <VerifiedIcon fontSize="large" color="primary" />,
      title: 'Chemical-Free',
      description: 'All our products are natural, organic, and free from harmful chemicals.'
    },
    {
      icon: <FavoriteIcon fontSize="large" color="primary" />,
      title: 'Health-Focused',
      description: 'Carefully selected products that promote wellness and a healthy lifestyle.'
    }
  ];

  if (loading && products.length === 0) {
    return <div className="loading">Loading products...</div>;
  }

  return (
    <Container maxWidth="lg">
      {/* Welcome Banner */}
      <Paper className="welcome-banner" elevation={0}>
        <Box sx={{ maxWidth: 600 }}>
          <Typography variant="h3" component="h1" gutterBottom>
            Fresh, Organic & Natural
          </Typography>
          <Typography variant="h5" gutterBottom>
            Personalized recommendations for your health and lifestyle.
          </Typography>
          <Typography variant="body1" paragraph>
            Farm-fresh products delivered directly to your doorstep, with AI-powered recommendations tailored to your health, diet, and preferences.
          </Typography>
          <Button 
            variant="contained" 
            color="secondary" 
            size="large"
            component={RouterLink}
            to="/products"
            sx={{ mr: 2 }}
          >
            Browse Products
          </Button>
          <Button 
            variant="outlined" 
            color="inherit"
            component={RouterLink}
            to="/about"
          >
            Learn More
          </Button>
        </Box>
      </Paper>

      {/* Categories */}
      <Box sx={{ my: 6 }}>
        <Typography variant="h5" component="h2" className="section-title" gutterBottom>
          Shop by Category
        </Typography>
        <Grid container spacing={3} sx={{ mt: 2 }}>
          {categories.map((category) => (
            <Grid item xs={6} sm={4} md={2} key={category.id}>
              <Card 
                component={RouterLink} 
                to={`/products/category/${category.id}`}
                sx={{ 
                  textDecoration: 'none',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <CardMedia
                  component="img"
                  height="140"
                  image={category.image ? `/images/${category.image}` : `https://via.placeholder.com/140?text=${category.name}`}
                  alt={category.name}
                />
                <CardContent sx={{ textAlign: 'center' }}>
                  <Typography gutterBottom variant="subtitle1" component="div">
                    {category.name}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
      
      {/* Benefits Section */}
      <Box className="benefits-section">
        <Typography variant="h5" component="h2" className="section-title" gutterBottom>
          Why Choose Farm2Bag?
        </Typography>
        <Grid container spacing={4} sx={{ mt: 2 }}>
          {benefits.map((benefit, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Box sx={{ textAlign: 'center', p: 3 }}>
                {benefit.icon}
                <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
                  {benefit.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {benefit.description}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>
      
      <Divider sx={{ my: 6 }} />
      
      {/* Personalized Recommendations */}
      {user && (
        <Box sx={{ mb: 6 }}>
          <Typography variant="h4" gutterBottom>
            Personalized For You
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            Welcome back, {user.name}! Here are some products tailored to your profile.
          </Typography>
          
          {healthRecommendations.length > 0 && (
            <RecommendationSection
              title="Health Recommendations"
              description="Products selected based on your health profile and nutritional needs."
              products={healthRecommendations}
            />
          )}
          
          {dietRecommendations.length > 0 && (
            <RecommendationSection
              title="Diet-Based Recommendations"
              description="Products that align with your dietary requirements."
              products={dietRecommendations}
            />
          )}
          
          {professionRecommendations.length > 0 && (
            <RecommendationSection
              title="For Your Lifestyle"
              description={`Recommendations based on your profession as a ${user.profession}.`}
              products={professionRecommendations}
            />
          )}
          
          {cosmeticRecommendations.length > 0 && (
            <RecommendationSection
              title="Skincare Recommendations"
              description={`Natural cosmetic products suitable for your ${user.skinType} skin.`}
              products={cosmeticRecommendations}
              category="Cosmetics"
            />
          )}
        </Box>
      )}
      
      {/* Seasonal Recommendations */}
      {seasonalProducts.length > 0 && (
        <RecommendationSection
          title="Seasonal Highlights"
          description="Fresh, in-season products at their peak of flavor and nutritional value."
          products={seasonalProducts}
        />
      )}
      
      {/* Featured Products */}
      <Box sx={{ mb: 6 }}>
        <Typography variant="h5" component="h2" className="section-title" gutterBottom>
          Featured Products
        </Typography>
        <Grid container spacing={3} sx={{ mt: 2 }}>
          {featuredProducts.map((product) => (
            <Grid item key={product.id} xs={12} sm={6} md={3}>
              <ProductCard product={product} />
            </Grid>
          ))}
        </Grid>
        <Box sx={{ textAlign: 'center', mt: 4 }}>
          <Button 
            variant="outlined" 
            color="primary" 
            component={RouterLink} 
            to="/products"
            size="large"
          >
            View All Products
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default Home;
