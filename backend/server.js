const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');
const data = require('./data/items');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Import recommendation algorithms
const {
  getProductPairings,
  getHealthRecommendations,
  getDietBasedRecommendations,
  getHealthConditionRecommendations,
  getSeasonalRecommendations,
  getProfessionRecommendations,
  getCosmeticRecommendations,
  getInnovativeRecommendations
} = require('./algorithms/recommendationEngine');

// API Routes
app.get('/api/products', (req, res) => {
  res.json(data.products);
});

app.get('/api/products/:id', (req, res) => {
  const product = data.products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
});

app.get('/api/users', (req, res) => {
  res.json(data.userProfiles);
});

app.get('/api/users/:id', (req, res) => {
  const user = data.userProfiles.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
});

// Recommendation Routes
app.get('/api/recommendations/product-pairings/:productId', (req, res) => {
  const productId = parseInt(req.params.productId);
  const recommendations = getProductPairings(productId, data.products);
  res.json(recommendations);
});

app.post('/api/recommendations/health', (req, res) => {
  const { age, gender, height, weight } = req.body;
  const recommendations = getHealthRecommendations(age, gender, height, weight, data.products);
  res.json(recommendations);
});

app.post('/api/recommendations/diet', (req, res) => {
  const { bmi, weight, height } = req.body;
  const recommendations = getDietBasedRecommendations(bmi, weight, height, data.products);
  res.json(recommendations);
});

app.post('/api/recommendations/conditions', (req, res) => {
  const { conditions } = req.body;
  const recommendations = getHealthConditionRecommendations(conditions, data.products);
  res.json(recommendations);
});

app.get('/api/recommendations/seasonal', (req, res) => {
  const currentSeason = getCurrentSeason();
  const recommendations = getSeasonalRecommendations(currentSeason, data.products);
  res.json(recommendations);
});

app.post('/api/recommendations/profession', (req, res) => {
  const { profession } = req.body;
  const recommendations = getProfessionRecommendations(profession, data.products);
  res.json(recommendations);
});

app.post('/api/recommendations/cosmetics', (req, res) => {
  const { skinType, concerns } = req.body;
  const recommendations = getCosmeticRecommendations(skinType, concerns, data.products);
  res.json(recommendations);
});

app.post('/api/recommendations/innovative', (req, res) => {
  const { userId, preferences } = req.body;
  const user = data.userProfiles.find(u => u.id === parseInt(userId));
  const recommendations = getInnovativeRecommendations(user, preferences, data.products);
  res.json(recommendations);
});

// Personalized recommendations for a specific user
app.get('/api/recommendations/user/:userId', (req, res) => {
  const userId = parseInt(req.params.userId);
  const user = data.userProfiles.find(u => u.id === parseInt(userId));
  
  if (!user) return res.status(404).json({ message: 'User not found' });
  
  // Get recommendations based on user profile
  const healthRecs = getHealthRecommendations(user.age, user.gender, user.height, user.weight, data.products);
  const dietRecs = getDietBasedRecommendations(user.bmi, user.weight, user.height, data.products);
  const conditionRecs = getHealthConditionRecommendations(user.healthConditions, data.products);
  const professionRecs = getProfessionRecommendations(user.profession, data.products);
  const cosmeticRecs = getCosmeticRecommendations(user.skinType, [], data.products);
  
  // Combine and rank recommendations
  const allRecommendations = [
    ...healthRecs.map(r => ({ ...r, source: 'health' })),
    ...dietRecs.map(r => ({ ...r, source: 'diet' })),
    ...conditionRecs.map(r => ({ ...r, source: 'condition' })),
    ...professionRecs.map(r => ({ ...r, source: 'profession' })),
    ...cosmeticRecs.map(r => ({ ...r, source: 'cosmetic' }))
  ];
  
  // Remove duplicates and sort by relevance
  const uniqueRecommendations = Array.from(new Map(
    allRecommendations.map(item => [item.id, item])
  ).values());
  
  res.json(uniqueRecommendations);
});

// Chatbot endpoint
app.post('/api/chatbot', (req, res) => {
  const { message, userId } = req.body;
  
  // Process the user message and generate a response with recommendations
  // This is a simplified example - in a real system, this would use NLP
  let response = {
    message: "I'm sorry, I couldn't understand your request.",
    recommendations: []
  };
  
  const lowerMsg = message.toLowerCase();
  const user = userId ? data.userProfiles.find(u => u.id === parseInt(userId)) : null;
  
  if (lowerMsg.includes('diabetes') || lowerMsg.includes('blood sugar')) {
    response = {
      message: "Here are some products that may help manage blood sugar levels:",
      recommendations: getHealthConditionRecommendations(['Diabetes'], data.products)
    };
  } else if (lowerMsg.includes('weight loss') || lowerMsg.includes('lose weight')) {
    response = {
      message: "Here are some products that may support weight management:",
      recommendations: getDietBasedRecommendations(27, 70, 160, data.products)
    };
  } else if (lowerMsg.includes('recommend') && lowerMsg.includes('products')) {
    if (user) {
      const healthRecs = getHealthRecommendations(user.age, user.gender, user.height, user.weight, data.products);
      response = {
        message: `Based on your profile, here are some personalized recommendations, ${user.name}:`,
        recommendations: healthRecs
      };
    } else {
      response = {
        message: "I'd be happy to recommend products for you. Could you please provide more information about your needs?",
        recommendations: getSeasonalRecommendations(getCurrentSeason(), data.products)
      };
    }
  } else if (lowerMsg.includes('skin') || lowerMsg.includes('cosmetic')) {
    const skinType = lowerMsg.includes('dry') ? 'Dry' : 
                    lowerMsg.includes('oily') ? 'Oily' : 
                    lowerMsg.includes('normal') ? 'Normal' : 'All';
    response = {
      message: `Here are some skincare products for ${skinType} skin:`,
      recommendations: getCosmeticRecommendations(skinType, [], data.products)
    };
  }
  
  res.json(response);
});

// Helper function to determine current season
function getCurrentSeason() {
  const now = new Date();
  const month = now.getMonth();
  
  if (month >= 2 && month <= 4) return 'Spring';
  if (month >= 5 && month <= 7) return 'Summer';
  if (month >= 8 && month <= 10) return 'Autumn';
  return 'Winter';
}

// Serve static assets in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static('client/build'));
  
  app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, 'client', 'build', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
