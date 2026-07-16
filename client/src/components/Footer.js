import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  Divider,
  IconButton
} from '@mui/material';
import {
  Facebook as FacebookIcon,
  Twitter as TwitterIcon,
  Instagram as InstagramIcon,
  YouTube as YouTubeIcon,
} from '@mui/icons-material';

const Footer = () => {
  return (
    <Box component="footer" sx={{ bgcolor: 'background.paper', py: 6, mt: 'auto' }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" color="primary" gutterBottom>
              FARM2BAG
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph>
              Bringing chemical-free, natural and organic products
              directly from farmers to your doorstep.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <IconButton size="small" color="primary">
                <FacebookIcon />
              </IconButton>
              <IconButton size="small" color="primary">
                <TwitterIcon />
              </IconButton>
              <IconButton size="small" color="primary">
                <InstagramIcon />
              </IconButton>
              <IconButton size="small" color="primary">
                <YouTubeIcon />
              </IconButton>
            </Box>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              Products
            </Typography>
            <Link component={RouterLink} to="/products/category/pulses" color="text.secondary" display="block" variant="body2" sx={{ mb: 1 }}>
              Pulses & Lentils
            </Link>
            <Link component={RouterLink} to="/products/category/grains" color="text.secondary" display="block" variant="body2" sx={{ mb: 1 }}>
              Grains
            </Link>
            <Link component={RouterLink} to="/products/category/spices" color="text.secondary" display="block" variant="body2" sx={{ mb: 1 }}>
              Spices
            </Link>
            <Link component={RouterLink} to="/products/category/oils" color="text.secondary" display="block" variant="body2" sx={{ mb: 1 }}>
              Cold-Pressed Oils
            </Link>
            <Link component={RouterLink} to="/products/category/cosmetics" color="text.secondary" display="block" variant="body2" sx={{ mb: 1 }}>
              Natural Cosmetics
            </Link>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              Company
            </Typography>
            <Link component={RouterLink} to="/about" color="text.secondary" display="block" variant="body2" sx={{ mb: 1 }}>
              About Us
            </Link>
            <Link component={RouterLink} to="/farmers" color="text.secondary" display="block" variant="body2" sx={{ mb: 1 }}>
              Our Farmers
            </Link>
            <Link component={RouterLink} to="/blog" color="text.secondary" display="block" variant="body2" sx={{ mb: 1 }}>
              Blog
            </Link>
            <Link component={RouterLink} to="/careers" color="text.secondary" display="block" variant="body2" sx={{ mb: 1 }}>
              Careers
            </Link>
            <Link component={RouterLink} to="/contact" color="text.secondary" display="block" variant="body2" sx={{ mb: 1 }}>
              Contact Us
            </Link>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              Help
            </Typography>
            <Link component={RouterLink} to="/faq" color="text.secondary" display="block" variant="body2" sx={{ mb: 1 }}>
              FAQ
            </Link>
            <Link component={RouterLink} to="/shipping" color="text.secondary" display="block" variant="body2" sx={{ mb: 1 }}>
              Shipping & Returns
            </Link>
            <Link component={RouterLink} to="/terms" color="text.secondary" display="block" variant="body2" sx={{ mb: 1 }}>
              Terms & Conditions
            </Link>
            <Link component={RouterLink} to="/privacy" color="text.secondary" display="block" variant="body2" sx={{ mb: 1 }}>
              Privacy Policy
            </Link>
          </Grid>
        </Grid>

        <Divider sx={{ mt: 4, mb: 4 }} />

        <Typography variant="body2" color="text.secondary" align="center">
          © {new Date().getFullYear()} Farm2Bag. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;
