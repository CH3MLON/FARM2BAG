import React from 'react';
import { Typography, Box, Grid, Divider, Chip } from '@mui/material';
import ProductCard from './ProductCard';

const RecommendationSection = ({ title, description, products, category }) => {
  if (!products || products.length === 0) return null;

  return (
    <Box sx={{ mb: 6 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" component="h2" className="section-title">
          {title}
        </Typography>
        {description && (
          <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
            {description}
          </Typography>
        )}
        {category && (
          <Chip 
            label={category} 
            color="primary" 
            variant="outlined" 
            size="small" 
            sx={{ mt: 1 }}
          />
        )}
      </Box>
      <Divider sx={{ mb: 3 }} />
      <Grid container spacing={3}>
        {products.map(product => (
          <Grid item key={product.id} xs={12} sm={6} md={4} lg={3}>
            <ProductCard product={product} showRecommendationReason={true} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default RecommendationSection;
