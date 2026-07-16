import React, { useState, useEffect } from 'react';
import { useParams, Link as RouterLink } from 'react-router-dom';
import {
  Container,
  Grid,
  Typography,
  Box,
  Button,
  Divider,
  Chip,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Rating,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tabs,
  Tab,
  Breadcrumbs,
  Link,
  Stack,
  Alert
} from '@mui/material';
import {
  ShoppingCart as CartIcon,
  Favorite as FavoriteIcon,
  CheckCircle as CheckCircleIcon,
  FiberManualRecord as BulletIcon,
  NavigateNext as NavigateNextIcon
} from '@mui/icons-material';
import RecommendationSection from '../components/RecommendationSection';
import axios from 'axios';

// Tab panel component
function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`product-tabpanel-${index}`}
      aria-labelledby={`product-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

const ProductDetail = ({ products }) => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tabValue, setTabValue] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  // Recommendations
  const [complementaryProducts, setComplementaryProducts] = useState([]);
  const [healthBasedProducts, setHealthBasedProducts] = useState([]);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        // If products are already loaded, find the product in the array
        if (products && products.length > 0) {
          const foundProduct = products.find(p => p.id.toString() === id);
          if (foundProduct) {
            setProduct(foundProduct);
            setLoading(false);
          } else {
            // If not found in array, fetch from API
            const res = await axios.get(`/api/products/${id}`);
            setProduct(res.data);
            setLoading(false);
          }
        } else {
          // If products aren't loaded yet, fetch from API
          const res = await axios.get(`/api/products/${id}`);
          setProduct(res.data);
          setLoading(false);
        }
      } catch (err) {
        setError('Error loading product. Please try again later.');
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, products]);

  useEffect(() => {
    const fetchRecommendations = async () => {
      if (product) {
        try {
          // Fetch complementary product recommendations
          const complementaryRes = await axios.get(`/api/recommendations/complementary/${product.id}`);
          setComplementaryProducts(complementaryRes.data);

          // Fetch health-based recommendations related to this product
          const healthRes = await axios.get(`/api/recommendations/health-related/${product.id}`);
          setHealthBasedProducts(healthRes.data);
        } catch (err) {
          console.error('Error fetching recommendations:', err);
        }
      }
    };

    fetchRecommendations();
  }, [product]);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleQuantityChange = (amount) => {
    const newQuantity = quantity + amount;
    if (newQuantity >= 1) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = () => {
    // In a real app, this would add to the cart in state or call an API
    setAdded(true);
    setTimeout(() => setAdded(false), 3000);
  };

  if (loading) return <div className="loading">Loading product...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!product) return <div className="error">Product not found</div>;

  // Use a placeholder image if the product image is not available
  const imageUrl = product.image 
    ? `/images/${product.image}` 
    : `https://via.placeholder.com/600x400?text=${product.name}`;

  return (
    <Container maxWidth="lg">
      {/* Breadcrumbs */}
      <Breadcrumbs 
        separator={<NavigateNextIcon fontSize="small" />} 
        aria-label="breadcrumb"
        sx={{ mb: 3, mt: 1 }}
      >
        <Link component={RouterLink} to="/" color="inherit">
          Home
        </Link>
        <Link component={RouterLink} to="/products" color="inherit">
          Products
        </Link>
        <Link 
          component={RouterLink} 
          to={`/products/category/${product.category.toLowerCase()}`} 
          color="inherit"
        >
          {product.category}
        </Link>
        <Typography color="text.primary">{product.name}</Typography>
      </Breadcrumbs>

      {added && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {product.name} added to your cart!
        </Alert>
      )}

      <Grid container spacing={4} className="product-detail-section">
        {/* Product Image */}
        <Grid item xs={12} md={6}>
          <Box 
            component="img"
            src={imageUrl}
            alt={product.name}
            sx={{
              width: '100%',
              borderRadius: 2,
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              mb: 2
            }}
          />
          {product.tags && product.tags.length > 0 && (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2 }}>
              {product.tags.map((tag, index) => (
                <Chip 
                  key={index} 
                  label={tag} 
                  variant="outlined" 
                  color="primary" 
                  size="small"
                />
              ))}
            </Box>
          )}
        </Grid>

        {/* Product Details */}
        <Grid item xs={12} md={6}>
          <Typography variant="h4" component="h1" gutterBottom>
            {product.name}
          </Typography>
          
          <Typography variant="subtitle1" color="text.secondary" gutterBottom>
            {product.category}
          </Typography>
          
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Rating value={product.rating || 4.5} precision={0.5} readOnly />
            <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
              {product.reviews ? `${product.reviews.length} reviews` : '128 reviews'}
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', alignItems: 'baseline', mb: 3 }}>
            <Typography variant="h4" color="primary" sx={{ fontWeight: 'bold', mr: 2 }}>
              ₹{product.price}
            </Typography>
            <Typography variant="body1" color="text.secondary">
              / {product.unit}
            </Typography>
            {product.oldPrice && (
              <Typography 
                variant="body1" 
                color="text.secondary" 
                sx={{ ml: 2, textDecoration: 'line-through' }}
              >
                ₹{product.oldPrice}
              </Typography>
            )}
          </Box>
          
          {product.availability && (
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <CheckCircleIcon color="success" sx={{ mr: 1 }} />
              <Typography variant="body2">
                {product.availability === 'in_stock' 
                  ? 'In Stock' 
                  : product.availability === 'limited' 
                    ? 'Limited Stock' 
                    : 'Out of Stock'}
              </Typography>
            </Box>
          )}
          
          <Typography variant="body1" paragraph>
            {product.description}
          </Typography>
          
          {/* Product benefits */}
          {product.benefits && product.benefits.length > 0 && (
            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>
                Benefits:
              </Typography>
              <List dense>
                {product.benefits.map((benefit, index) => (
                  <ListItem key={index} disableGutters>
                    <ListItemIcon sx={{ minWidth: 30 }}>
                      <BulletIcon color="primary" fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary={benefit} />
                  </ListItem>
                ))}
              </List>
            </Box>
          )}
          
          {/* Quantity selector */}
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <Button 
              variant="outlined" 
              size="small" 
              onClick={() => handleQuantityChange(-1)}
              disabled={quantity <= 1}
            >
              -
            </Button>
            <Typography sx={{ mx: 2 }}>{quantity}</Typography>
            <Button 
              variant="outlined" 
              size="small" 
              onClick={() => handleQuantityChange(1)}
            >
              +
            </Button>
          </Box>
          
          {/* Add to cart button */}
          <Stack direction="row" spacing={2}>
            <Button 
              variant="contained" 
              color="primary" 
              size="large" 
              startIcon={<CartIcon />}
              onClick={handleAddToCart}
              sx={{ flex: 1 }}
            >
              Add to Cart
            </Button>
            <Button 
              variant="outlined" 
              color="primary" 
              size="large" 
              startIcon={<FavoriteIcon />}
              sx={{ flex: 0.3 }}
            >
              Save
            </Button>
          </Stack>
        </Grid>
      </Grid>

      {/* Product tabs */}
      <Box sx={{ width: '100%', mt: 6 }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs 
            value={tabValue} 
            onChange={handleTabChange}
            aria-label="product information tabs"
          >
            <Tab label="Details" id="product-tab-0" aria-controls="product-tabpanel-0" />
            <Tab label="Nutritional Info" id="product-tab-1" aria-controls="product-tabpanel-1" />
            <Tab label="How to Use" id="product-tab-2" aria-controls="product-tabpanel-2" />
            <Tab label="Reviews" id="product-tab-3" aria-controls="product-tabpanel-3" />
          </Tabs>
        </Box>

        {/* Details tab */}
        <TabPanel value={tabValue} index={0}>
          <Typography variant="body1" paragraph>
            {product.detailedDescription || 
              `${product.name} is sourced directly from organic farms. Our products are chemical-free, 
              preservative-free, and grown using sustainable farming practices. We ensure that all our products 
              are harvested at the optimal time to maximize their nutritional value and taste.`}
          </Typography>
          
          {product.certifications && (
            <Box sx={{ mt: 3 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>
                Certifications:
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {product.certifications.map((cert, index) => (
                  <Chip key={index} label={cert} color="primary" variant="outlined" />
                ))}
              </Box>
            </Box>
          )}
          
          {product.origins && (
            <Box sx={{ mt: 3 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>
                Origin:
              </Typography>
              <Typography variant="body1">
                {product.origins}
              </Typography>
            </Box>
          )}
          
          {product.ingredients && (
            <Box sx={{ mt: 3 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>
                Ingredients:
              </Typography>
              <Typography variant="body1">
                {product.ingredients}
              </Typography>
            </Box>
          )}
        </TabPanel>

        {/* Nutritional Info tab */}
        <TabPanel value={tabValue} index={1}>
          {product.nutritionalInfo && Object.keys(product.nutritionalInfo).length > 0 ? (
            <TableContainer component={Paper} variant="outlined">
              <Table aria-label="nutritional information table">
                <TableHead>
                  <TableRow>
                    <TableCell>Nutrient</TableCell>
                    <TableCell align="right">Amount per 100g</TableCell>
                    <TableCell>% Daily Value*</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {Object.entries(product.nutritionalInfo).map(([nutrient, value]) => (
                    <TableRow key={nutrient}>
                      <TableCell component="th" scope="row">
                        {nutrient.charAt(0).toUpperCase() + nutrient.slice(1).replace('_', ' ')}
                      </TableCell>
                      <TableCell align="right">{value}</TableCell>
                      <TableCell>
                        {/* Daily value would depend on the nutrient and recommended daily intake */}
                        {Math.round(Math.random() * 50) + 5}%
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <Box sx={{ p: 2 }}>
                <Typography variant="caption">
                  * Percent Daily Values are based on a 2,000 calorie diet. Your daily values may be higher or lower depending on your calorie needs.
                </Typography>
              </Box>
            </TableContainer>
          ) : (
            <Typography variant="body1">
              Nutritional information for this product is currently being updated. Please check back later.
            </Typography>
          )}
        </TabPanel>

        {/* How to Use tab */}
        <TabPanel value={tabValue} index={2}>
          {product.usage ? (
            <Typography variant="body1" paragraph>
              {product.usage}
            </Typography>
          ) : (
            <>
              <Typography variant="body1" paragraph>
                {`Here are some recommendations for using ${product.name} in your daily routine:`}
              </Typography>
              <List>
                <ListItem>
                  <ListItemIcon>
                    <BulletIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText primary={`Store ${product.name} in a cool, dry place away from direct sunlight.`} />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <BulletIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText primary="Use within 3 months of opening for the best flavor and nutritional benefits." />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <BulletIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText primary={`Incorporate ${product.name} into your meals for added nutrition and flavor.`} />
                </ListItem>
              </List>
            </>
          )}
        </TabPanel>

        {/* Reviews tab */}
        <TabPanel value={tabValue} index={3}>
          <Typography variant="body1" paragraph>
            Customer reviews for this product will appear here. Be the first to leave a review!
          </Typography>
          <Button variant="outlined" color="primary">
            Write a Review
          </Button>
        </TabPanel>
      </Box>

      {/* Recommendations */}
      <Box sx={{ mt: 6 }}>
        {complementaryProducts.length > 0 && (
          <RecommendationSection
            title="Frequently Bought Together"
            description="Products that pair well with this item"
            products={complementaryProducts}
          />
        )}
        
        {healthBasedProducts.length > 0 && (
          <RecommendationSection
            title="Health-Based Recommendations"
            description="Products with similar health benefits"
            products={healthBasedProducts}
          />
        )}
      </Box>
    </Container>
  );
};

export default ProductDetail;
