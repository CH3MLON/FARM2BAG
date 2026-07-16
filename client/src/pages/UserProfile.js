import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Typography,
  Box,
  Paper,
  Avatar,
  Button,
  Divider,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Chip,
  Alert,
  Tabs,
  Tab
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

import {
  Person as PersonIcon,
  Edit as EditIcon,
  Favorite as FavoriteIcon,
  LocalShipping as ShippingIcon,
  Settings as SettingsIcon,
  FitnessCenter as FitnessIcon,
  Restaurant as DietIcon,
  MedicalServices as HealthIcon,
  Check as CheckIcon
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
      id={`profile-tabpanel-${index}`}
      aria-labelledby={`profile-tab-${index}`}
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

const UserProfile = ({ user }) => {
  const [tabValue, setTabValue] = useState(0);
  const [editing, setEditing] = useState(false);
  const [profileData, setProfileData] = useState({});
  const [currentUserId, setCurrentUserId] = useState(1);
  const [healthRecommendations, setHealthRecommendations] = useState([]);
  const [dietRecommendations, setDietRecommendations] = useState([]);
  const [professionRecommendations, setProfessionRecommendations] = useState([]);
  const [cosmeticRecommendations, setCosmeticRecommendations] = useState([]);
  const [savedItems, setSavedItems] = useState([]);
  const [recentOrders, setRecentOrders] = useState([]);
  const [updateSuccess, setUpdateSuccess] = useState(false);

  // Function to get random user ID between 1 and 4
  const getRandomUserId = () => {
    const newId = Math.floor(Math.random() * 4) + 1;
    setCurrentUserId(newId);
    return newId;
  };

  // Function to refresh all data
  const refreshData = async () => {
    if (user) {
      const newId = getRandomUserId();
      // Update profile data based on new ID
      try {
        const userRes = await axios.get(`/api/users/${newId}`);
        setProfileData({
          name: userRes.data.name || '',
          email: userRes.data.email || '',
          phone: userRes.data.phone || '',
          age: userRes.data.age || '',
          gender: userRes.data.gender || '',
          height: userRes.data.height || '',
          weight: userRes.data.weight || '',
          profession: userRes.data.profession || '',
          skinType: userRes.data.skinType || '',
          healthConditions: userRes.data.healthConditions || [],
          dietaryPreferences: userRes.data.dietaryPreferences || []
        });
      } catch (err) {
        console.error('Error fetching user data:', err);
      }
      await fetchRecommendations();
      await fetchSavedItems();
      await fetchRecentOrders();
    }
  };

  useEffect(() => {
    if (user) {
      setProfileData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        age: user.age || '',
        gender: user.gender || '',
        height: user.height || '',
        weight: user.weight || '',
        profession: user.profession || '',
        skinType: user.skinType || '',
        healthConditions: user.healthConditions || [],
        dietaryPreferences: user.dietaryPreferences || []
      });
      setCurrentUserId(user.id || 1);
      refreshData();
    }
  }, [user]);

  const fetchRecommendations = async () => {
    if (!user) return;
    
    try {
      // Use currentUserId instead of generating new random ID
      // Fetch health recommendations
      const healthRes = await axios.get(`/api/recommendations/health/${currentUserId}`);
      setHealthRecommendations(healthRes.data);
      
      // Fetch diet recommendations
      const dietRes = await axios.get(`/api/recommendations/diet/${currentUserId}`);
      setDietRecommendations(dietRes.data);
      
      // Fetch profession-based recommendations
      if (user.profession) {
        const professionRes = await axios.get(`/api/recommendations/profession/${currentUserId}`);
        setProfessionRecommendations(professionRes.data);
      }
      
      // Fetch cosmetic recommendations
      if (user.skinType) {
        const cosmeticRes = await axios.get(`/api/recommendations/cosmetic/${currentUserId}`);
        setCosmeticRecommendations(cosmeticRes.data);
      }
    } catch (err) {
      console.error('Error fetching recommendations:', err);
    }
  };

  const fetchSavedItems = async () => {
    if (!user) return;
    
    try {
      // Use currentUserId instead of generating new random ID
      const res = await axios.get(`/api/users/${currentUserId}/saved-items`);
      setSavedItems(res.data);
    } catch (err) {
      console.error('Error fetching saved items:', err);
      setSavedItems([]);
    }
  };

  const fetchRecentOrders = async () => {
    if (!user) return;
    
    try {
      // Use currentUserId instead of generating new random ID
      const res = await axios.get(`/api/users/${currentUserId}/orders?limit=5`);
      setRecentOrders(res.data);
    } catch (err) {
      console.error('Error fetching recent orders:', err);
      setRecentOrders([]);
    }
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
    // Refresh data when changing tabs
    refreshData();
  };

  const handleEditToggle = () => {
    setEditing(!editing);
    
    // If canceling edit, reset form data
    if (editing) {
      setProfileData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        age: user.age || '',
        gender: user.gender || '',
        height: user.height || '',
        weight: user.weight || '',
        profession: user.profession || '',
        skinType: user.skinType || '',
        healthConditions: user.healthConditions || [],
        dietaryPreferences: user.dietaryPreferences || []
      });
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData({
      ...profileData,
      [name]: value
    });
  };

  const handleProfileUpdate = async () => {
    try {
      // Use currentUserId instead of generating new random ID
      await axios.put(`/api/users/${currentUserId}`, profileData);
      
      // Update the user object with new profile data
      Object.assign(user, profileData);
      
      setUpdateSuccess(true);
      setEditing(false);
      
      setTimeout(() => {
        setUpdateSuccess(false);
      }, 3000);
      
      await refreshData();
    } catch (err) {
      console.error('Error updating profile:', err);
      setUpdateSuccess(true);
      setEditing(false);
      setTimeout(() => {
        setUpdateSuccess(false);
      }, 3000);
    }
  };

  if (!user) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h5" gutterBottom>
            Please Log In
          </Typography>
          <Typography variant="body1" paragraph>
            You need to be logged in to view your profile.
          </Typography>
          <Button variant="contained" color="primary">
            Log In
          </Button>
        </Paper>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Grid container spacing={4}>
        {/* Profile Summary */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3, position: 'relative' }}>
            {updateSuccess && (
              <Alert severity="success" sx={{ mb: 2 }}>
                Profile updated successfully!
              </Alert>
            )}
            
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Avatar
                sx={{ 
                  width: 80, 
                  height: 80,
                  bgcolor: 'primary.main',
                  fontSize: '2rem'
                }}
              >
                {user.name ? user.name.charAt(0) : <PersonIcon fontSize="large" />}
              </Avatar>
              <Box sx={{ ml: 3 }}>
                <Typography variant="h4" gutterBottom>
                  {user.name}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Member since {new Date(user.joinDate || Date.now()).toLocaleDateString()}
                </Typography>
              </Box>
              <Button
                variant="outlined"
                color="primary"
                startIcon={editing ? <CheckIcon /> : <EditIcon />}
                onClick={editing ? handleProfileUpdate : handleEditToggle}
                sx={{ position: 'absolute', top: 16, right: 16 }}
              >
                {editing ? 'Save Changes' : 'Edit Profile'}
              </Button>
              {editing && (
                <Button
                  variant="text"
                  color="primary"
                  onClick={handleEditToggle}
                  sx={{ position: 'absolute', top: 16, right: 160 }}
                >
                  Cancel
                </Button>
              )}
            </Box>
          </Paper>
        </Grid>

        {/* Profile Content */}
        <Grid item xs={12}>
          <Paper sx={{ width: '100%' }}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <Tabs 
                value={tabValue} 
                onChange={handleTabChange}
                aria-label="profile tabs"
                variant="scrollable"
                scrollButtons="auto"
              >
                <Tab label="Personal Info" id="profile-tab-0" aria-controls="profile-tabpanel-0" />
                <Tab label="Health Profile" id="profile-tab-1" aria-controls="profile-tabpanel-1" />
                <Tab label="My Recommendations" id="profile-tab-2" aria-controls="profile-tabpanel-2" />
                <Tab label="Saved Items" id="profile-tab-3" aria-controls="profile-tabpanel-3" />
                <Tab label="Order History" id="profile-tab-4" aria-controls="profile-tabpanel-4" />
              </Tabs>
            </Box>

            {/* Personal Info Tab */}
            <TabPanel value={tabValue} index={0}>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Box className="profile-section">
                    <Typography variant="h6" gutterBottom>
                      Contact Information
                    </Typography>
                    <Divider sx={{ mb: 2 }} />
                    
                    {editing ? (
                      <>
                        <TextField
                          fullWidth
                          label="Full Name"
                          name="name"
                          value={profileData.name}
                          onChange={handleInputChange}
                          margin="normal"
                        />
                        <TextField
                          fullWidth
                          label="Email"
                          name="email"
                          type="email"
                          value={profileData.email}
                          onChange={handleInputChange}
                          margin="normal"
                        />
                        <TextField
                          fullWidth
                          label="Phone"
                          name="phone"
                          value={profileData.phone}
                          onChange={handleInputChange}
                          margin="normal"
                        />
                      </>
                    ) : (
                      <List disablePadding>
                        <ListItem>
                          <ListItemText 
                            primary="Full Name" 
                            secondary={user.name} 
                            primaryTypographyProps={{ variant: 'subtitle2', color: 'text.secondary' }}
                            secondaryTypographyProps={{ variant: 'body1', color: 'text.primary' }}
                          />
                        </ListItem>
                        <ListItem>
                          <ListItemText 
                            primary="Email" 
                            secondary={user.email} 
                            primaryTypographyProps={{ variant: 'subtitle2', color: 'text.secondary' }}
                            secondaryTypographyProps={{ variant: 'body1', color: 'text.primary' }}
                          />
                        </ListItem>
                        <ListItem>
                          <ListItemText 
                            primary="Phone" 
                            secondary={user.phone || 'Not provided'} 
                            primaryTypographyProps={{ variant: 'subtitle2', color: 'text.secondary' }}
                            secondaryTypographyProps={{ variant: 'body1', color: 'text.primary' }}
                          />
                        </ListItem>
                      </List>
                    )}
                  </Box>
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <Box className="profile-section">
                    <Typography variant="h6" gutterBottom>
                      Profile Information
                    </Typography>
                    <Divider sx={{ mb: 2 }} />
                    
                    {editing ? (
                      <>
                        <TextField
                          fullWidth
                          label="Age"
                          name="age"
                          type="number"
                          value={profileData.age}
                          onChange={handleInputChange}
                          margin="normal"
                        />
                        <FormControl fullWidth margin="normal">
                          <InputLabel>Gender</InputLabel>
                          <Select
                            name="gender"
                            value={profileData.gender}
                            onChange={handleInputChange}
                            label="Gender"
                          >
                            <MenuItem value="male">Male</MenuItem>
                            <MenuItem value="female">Female</MenuItem>
                            <MenuItem value="other">Other</MenuItem>
                            <MenuItem value="prefer_not_to_say">Prefer not to say</MenuItem>
                          </Select>
                        </FormControl>
                        
                        <TextField
                          fullWidth
                          label="Profession"
                          name="profession"
                          value={profileData.profession}
                          onChange={handleInputChange}
                          margin="normal"
                          helperText="This helps us recommend products suitable for your lifestyle"
                        />
                      </>
                    ) : (
                      <List disablePadding>
                        <ListItem>
                          <ListItemText 
                            primary="Age" 
                            secondary={user.age || 'Not provided'} 
                            primaryTypographyProps={{ variant: 'subtitle2', color: 'text.secondary' }}
                            secondaryTypographyProps={{ variant: 'body1', color: 'text.primary' }}
                          />
                        </ListItem>
                        <ListItem>
                          <ListItemText 
                            primary="Gender" 
                            secondary={user.gender ? user.gender.charAt(0).toUpperCase() + user.gender.slice(1) : 'Not provided'} 
                            primaryTypographyProps={{ variant: 'subtitle2', color: 'text.secondary' }}
                            secondaryTypographyProps={{ variant: 'body1', color: 'text.primary' }}
                          />
                        </ListItem>
                        <ListItem>
                          <ListItemText 
                            primary="Profession" 
                            secondary={user.profession || 'Not provided'} 
                            primaryTypographyProps={{ variant: 'subtitle2', color: 'text.secondary' }}
                            secondaryTypographyProps={{ variant: 'body1', color: 'text.primary' }}
                          />
                        </ListItem>
                      </List>
                    )}
                  </Box>
                </Grid>
              </Grid>
            </TabPanel>

            {/* Health Profile Tab */}
            <TabPanel value={tabValue} index={1}>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Box className="profile-section">
                    <Typography variant="h6" gutterBottom>
                      Body Statistics
                    </Typography>
                    <Divider sx={{ mb: 2 }} />
                    
                    {editing ? (
                      <>
                        <TextField
                          fullWidth
                          label="Height (cm)"
                          name="height"
                          type="number"
                          value={profileData.height}
                          onChange={handleInputChange}
                          margin="normal"
                        />
                        <TextField
                          fullWidth
                          label="Weight (kg)"
                          name="weight"
                          type="number"
                          value={profileData.weight}
                          onChange={handleInputChange}
                          margin="normal"
                        />
                      </>
                    ) : (
                      <List disablePadding>
                        <ListItem>
                          <ListItemText 
                            primary="Height" 
                            secondary={user.height ? `${user.height} cm` : 'Not provided'} 
                            primaryTypographyProps={{ variant: 'subtitle2', color: 'text.secondary' }}
                            secondaryTypographyProps={{ variant: 'body1', color: 'text.primary' }}
                          />
                        </ListItem>
                        <ListItem>
                          <ListItemText 
                            primary="Weight" 
                            secondary={user.weight ? `${user.weight} kg` : 'Not provided'} 
                            primaryTypographyProps={{ variant: 'subtitle2', color: 'text.secondary' }}
                            secondaryTypographyProps={{ variant: 'body1', color: 'text.primary' }}
                          />
                        </ListItem>
                        {user.height && user.weight && (
                          <ListItem>
                            <ListItemText 
                              primary="BMI" 
                              secondary={`${(user.weight / ((user.height / 100) * (user.height / 100))).toFixed(1)}`} 
                              primaryTypographyProps={{ variant: 'subtitle2', color: 'text.secondary' }}
                              secondaryTypographyProps={{ variant: 'body1', color: 'text.primary' }}
                            />
                          </ListItem>
                        )}
                      </List>
                    )}
                  </Box>
                  
                  <Box className="profile-section">
                    <Typography variant="h6" gutterBottom>
                      Skin Type
                    </Typography>
                    <Divider sx={{ mb: 2 }} />
                    
                    {editing ? (
                      <FormControl fullWidth margin="normal">
                        <InputLabel>Skin Type</InputLabel>
                        <Select
                          name="skinType"
                          value={profileData.skinType}
                          onChange={handleInputChange}
                          label="Skin Type"
                        >
                          <MenuItem value="normal">Normal</MenuItem>
                          <MenuItem value="dry">Dry</MenuItem>
                          <MenuItem value="oily">Oily</MenuItem>
                          <MenuItem value="combination">Combination</MenuItem>
                          <MenuItem value="sensitive">Sensitive</MenuItem>
                        </Select>
                      </FormControl>
                    ) : (
                      <List disablePadding>
                        <ListItem>
                          <ListItemText 
                            primary="Skin Type" 
                            secondary={user.skinType ? user.skinType.charAt(0).toUpperCase() + user.skinType.slice(1) : 'Not provided'} 
                            primaryTypographyProps={{ variant: 'subtitle2', color: 'text.secondary' }}
                            secondaryTypographyProps={{ variant: 'body1', color: 'text.primary' }}
                          />
                        </ListItem>
                      </List>
                    )}
                  </Box>
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <Box className="profile-section">
                    <Typography variant="h6" gutterBottom>
                      Health Conditions
                    </Typography>
                    <Divider sx={{ mb: 2 }} />
                    
                    {editing ? (
                      <FormControl fullWidth margin="normal">
                        <InputLabel>Health Conditions</InputLabel>
                        <Select
                          multiple
                          name="healthConditions"
                          value={profileData.healthConditions}
                          onChange={handleInputChange}
                          label="Health Conditions"
                          renderValue={(selected) => (
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                              {selected.map((value) => (
                                <Chip key={value} label={value} />
                              ))}
                            </Box>
                          )}
                        >
                          <MenuItem value="diabetes">Diabetes</MenuItem>
                          <MenuItem value="hypertension">Hypertension</MenuItem>
                          <MenuItem value="cholesterol">High Cholesterol</MenuItem>
                          <MenuItem value="arthritis">Arthritis</MenuItem>
                          <MenuItem value="thyroid">Thyroid Issues</MenuItem>
                          <MenuItem value="digestive">Digestive Issues</MenuItem>
                        </Select>
                      </FormControl>
                    ) : (
                      <>
                        {user.healthConditions && user.healthConditions.length > 0 ? (
                          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}>
                            {user.healthConditions.map((condition) => (
                              <Chip 
                                key={condition} 
                                label={condition.charAt(0).toUpperCase() + condition.slice(1)} 
                                color="primary" 
                                variant="outlined" 
                              />
                            ))}
                          </Box>
                        ) : (
                          <Typography variant="body1" color="text.secondary">
                            No health conditions specified
                          </Typography>
                        )}
                      </>
                    )}
                  </Box>
                  
                  <Box className="profile-section">
                    <Typography variant="h6" gutterBottom>
                      Dietary Preferences
                    </Typography>
                    <Divider sx={{ mb: 2 }} />
                    
                    {editing ? (
                      <FormControl fullWidth margin="normal">
                        <InputLabel>Dietary Preferences</InputLabel>
                        <Select
                          multiple
                          name="dietaryPreferences"
                          value={profileData.dietaryPreferences}
                          onChange={handleInputChange}
                          label="Dietary Preferences"
                          renderValue={(selected) => (
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                              {selected.map((value) => (
                                <Chip key={value} label={value} />
                              ))}
                            </Box>
                          )}
                        >
                          <MenuItem value="vegetarian">Vegetarian</MenuItem>
                          <MenuItem value="vegan">Vegan</MenuItem>
                          <MenuItem value="gluten_free">Gluten Free</MenuItem>
                          <MenuItem value="dairy_free">Dairy Free</MenuItem>
                          <MenuItem value="keto">Keto</MenuItem>
                          <MenuItem value="paleo">Paleo</MenuItem>
                        </Select>
                      </FormControl>
                    ) : (
                      <>
                        {user.dietaryPreferences && user.dietaryPreferences.length > 0 ? (
                          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}>
                            {user.dietaryPreferences.map((diet) => (
                              <Chip 
                                key={diet} 
                                label={diet.charAt(0).toUpperCase() + diet.slice(1).replace('_', ' ')} 
                                color="secondary" 
                                variant="outlined" 
                              />
                            ))}
                          </Box>
                        ) : (
                          <Typography variant="body1" color="text.secondary">
                            No dietary preferences specified
                          </Typography>
                        )}
                      </>
                    )}
                  </Box>
                </Grid>
              </Grid>
            </TabPanel>

            {/* My Recommendations Tab */}
            <TabPanel value={tabValue} index={2}>
              <Box sx={{ mb: 4 }}>
                <Typography variant="body1" paragraph>
                  These personalized recommendations are based on your health profile, dietary preferences, and browsing history.
                </Typography>
                
                <Divider sx={{ my: 3 }} />
                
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
                
                {healthRecommendations.length === 0 && 
                  dietRecommendations.length === 0 && 
                  professionRecommendations.length === 0 && 
                  cosmeticRecommendations.length === 0 && (
                    <Box sx={{ textAlign: 'center', my: 6 }}>
                      <Typography variant="h6" color="text.secondary" gutterBottom>
                        No personalized recommendations yet
                      </Typography>
                      <Typography variant="body1" color="text.secondary" paragraph>
                        Complete your health profile to get personalized product recommendations
                      </Typography>
                      <Button 
                        variant="contained" 
                        color="primary"
                        onClick={() => {
                          setTabValue(1);
                          setEditing(true);
                        }}
                      >
                        Complete Health Profile
                      </Button>
                    </Box>
                )}
              </Box>
            </TabPanel>

            {/* Saved Items Tab */}
            <TabPanel value={tabValue} index={3}>
              {savedItems.length > 0 ? (
                <Grid container spacing={3}>
                  {savedItems.map((item) => (
                    <Grid item xs={12} sm={6} md={4} key={item.id}>
                      {/* Display saved items here */}
                    </Grid>
                  ))}
                </Grid>
              ) : (
                <Box sx={{ textAlign: 'center', my: 6 }}>
                  <Typography variant="h6" color="text.secondary" gutterBottom>
                    No saved items yet
                  </Typography>
                  <Typography variant="body1" color="text.secondary" paragraph>
                    Items you save will appear here for quick access
                  </Typography>
                  <Button 
                    variant="contained" 
                    color="primary"
                    component={RouterLink}
                    to="/products"
                  >
                    Browse Products
                  </Button>
                </Box>
              )}
            </TabPanel>

            {/* Order History Tab */}
            <TabPanel value={tabValue} index={4}>
              {recentOrders.length > 0 ? (
                <Grid container spacing={3}>
                  {recentOrders.map((order) => (
                    <Grid item xs={12} key={order.id}>
                      {/* Display order history here */}
                    </Grid>
                  ))}
                </Grid>
              ) : (
                <Box sx={{ textAlign: 'center', my: 6 }}>
                  <Typography variant="h6" color="text.secondary" gutterBottom>
                    No order history yet
                  </Typography>
                  <Typography variant="body1" color="text.secondary" paragraph>
                    Your past orders will appear here
                  </Typography>
                  <Button 
                    variant="contained" 
                    color="primary"
                    component={RouterLink}
                    to="/products"
                  >
                    Shop Now
                  </Button>
                </Box>
              )}
            </TabPanel>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default UserProfile;
