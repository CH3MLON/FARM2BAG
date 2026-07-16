import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Chip,
  Box,
  Rating
} from '@mui/material';

const ProductCard = ({ product, showRecommendationReason = false }) => {
  // Use a placeholder image if the product image is not available
  const imageUrl = product.image 
    ? `/images/${product.image}` 
    : `https://via.placeholder.com/300x200?text=${product.name}`;

  // Extract the first 2 benefits to show on the card
  const displayBenefits = product.benefits ? product.benefits.slice(0, 2) : [];

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardMedia
        component="img"
        height="200"
        image={imageUrl}
        alt={product.name}
        sx={{ objectFit: 'cover' }}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" component="div" gutterBottom noWrap>
          {product.name}
        </Typography>
        
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          {product.category}
        </Typography>
        
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <Typography variant="h6" color="primary" sx={{ fontWeight: 'bold', mr: 1 }}>
            ₹{product.price}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            / {product.unit}
          </Typography>
        </Box>

        {displayBenefits.length > 0 && (
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
            {displayBenefits.map((benefit, index) => (
              <Chip 
                key={index} 
                label={benefit} 
                size="small" 
                variant="outlined" 
                color="primary"
              />
            ))}
          </Box>
        )}
        
        {showRecommendationReason && product.recommendationReason && (
          <Box sx={{ 
            bgcolor: 'rgba(76, 175, 80, 0.08)', 
            p: 1, 
            borderRadius: 1, 
            mb: 2 
          }}>
            <Typography variant="body2" color="primary.dark">
              {product.recommendationReason}
            </Typography>
          </Box>
        )}

        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 'auto' }}>
          <Button 
            component={RouterLink} 
            to={`/product/${product.id}`} 
            size="small" 
            color="primary"
          >
            View Details
          </Button>
          <Button size="small" variant="contained" color="primary">
            Add to Cart
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
