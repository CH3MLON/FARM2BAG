/**
 * Farm2Bag AI Recommendation Algorithm
 * This module implements the various recommendation algorithms
 * as described in the problem statement.
 */

// Product Pairing Recommendations using Association Rule Mining principles
function getProductPairings(productId, products) {
  const product = products.find(p => p.id === productId);
  if (!product) return [];
  
  // Get complementary products based on predefined pairings
  const complementaryIds = product.complementaryProducts || [];
  const complementaryProducts = products.filter(p => complementaryIds.includes(p.id));
  
  // Sort by relevance (can be expanded with actual association rule metrics)
  return complementaryProducts.map(p => ({
    ...p,
    relevanceScore: 0.9, // Placeholder for actual confidence/support metrics
    recommendationReason: `Often purchased with ${product.name}`
  }));
}

// Health Recommendations based on demographic data
function getHealthRecommendations(age, gender, height, weight, products) {
  // Calculate BMI
  const bmi = weight / ((height / 100) * (height / 100));
  
  // Determine recommended nutrients based on demographics
  const recommendedNutrients = [];
  
  if (age > 50) {
    recommendedNutrients.push('calcium', 'vitamin_c', 'fiber');
  } else if (age < 30) {
    recommendedNutrients.push('protein', 'iron');
  }
  
  if (gender === 'Female') {
    recommendedNutrients.push('iron', 'calcium');
  } else {
    recommendedNutrients.push('protein');
  }
  
  // Filter products that match recommended nutrients
  const recommendations = products.filter(product => {
    if (!product.nutritionalInfo) return false;
    
    // Check if product has any of the recommended nutrients
    return Object.keys(product.nutritionalInfo).some(nutrient => 
      recommendedNutrients.includes(nutrient) || 
      product.benefits.some(benefit => 
        benefit.toLowerCase().includes(nutrient.toLowerCase())
      )
    );
  });
  
  // Sort by relevance and add recommendation reason
  return recommendations.slice(0, 5).map(product => ({
    ...product,
    relevanceScore: 0.8,
    recommendationReason: `Suitable for your age (${age}) and gender (${gender})`
  }));
}

// Diet-Based Recommendations using Knowledge-Based Rules
function getDietBasedRecommendations(bmi, weight, height, products) {
  let bodyType = '';
  let recommendations = [];
  
  // Determine body type based on BMI
  if (bmi < 18.5) {
    bodyType = 'Underweight';
  } else if (bmi >= 18.5 && bmi < 25) {
    bodyType = 'Normal';
  } else if (bmi >= 25 && bmi < 30) {
    bodyType = 'Overweight';
  } else {
    bodyType = 'Obese';
  }
  
  // Filter products suitable for this body type
  recommendations = products.filter(product => {
    if (!product.suitableFor || !product.suitableFor.bodyTypes) return false;
    
    return product.suitableFor.bodyTypes.includes(bodyType) || 
           product.suitableFor.bodyTypes.includes('All');
  });
  
  // Add specific recommendations based on body type
  const specificReasons = {
    'Underweight': 'help with healthy weight gain',
    'Normal': 'maintain your healthy weight',
    'Overweight': 'support weight management',
    'Obese': 'assist with weight loss goals'
  };
  
  // Sort by relevance and add recommendation reason
  return recommendations.slice(0, 5).map(product => ({
    ...product,
    relevanceScore: 0.85,
    recommendationReason: `Selected to ${specificReasons[bodyType]}`
  }));
}

// Health Condition-Based Recommendations using Expert System approach
function getHealthConditionRecommendations(conditions, products) {
  if (!conditions || conditions.length === 0) return [];
  
  // Map of health conditions to beneficial product properties
  const conditionBenefitsMap = {
    'Diabetes': ['blood sugar', 'diabetes', 'low glycemic', 'sugar'],
    'Cancer': ['antioxidant', 'anti-cancer', 'immunity'],
    'Heart Disease': ['heart', 'cholesterol', 'cardiovascular'],
    'High cholesterol': ['cholesterol', 'heart'],
    'Anemia': ['iron', 'hemoglobin', 'blood'],
    'Joint pain': ['anti-inflammatory', 'inflammation', 'joint'],
    'High blood pressure': ['blood pressure', 'hypertension'],
    'Obesity': ['weight loss', 'fat', 'metabolism'],
    'Osteoporosis': ['calcium', 'bone'],
    'Constipation': ['fiber', 'digestion'],
    'Low immunity': ['immunity', 'antioxidant', 'vitamin'],
    'Digestion issues': ['digestion', 'probiotic', 'fiber'],
    'Inflammation': ['anti-inflammatory', 'inflammation'],
    'Skin problems': ['skin', 'antioxidant'],
    'Hair fall': ['hair', 'protein'],
    'Dry skin': ['moisturize', 'hydration'],
    'Low energy': ['energy', 'protein', 'carbohydrate'],
    'Mood swings': ['mood', 'mental', 'brain'],
    'Calcium deficiency': ['calcium', 'bone'],
    'Protein deficiency': ['protein', 'nutrition']
  };
  
  // Collect suitable keywords for all conditions
  const keywords = conditions.flatMap(condition => 
    conditionBenefitsMap[condition] || []
  );
  
  // Filter products that have benefits matching the keywords
  const recommendations = products.filter(product => {
    if (!product.benefits || !product.suitableFor) return false;
    
    // Check if product benefits match any keywords
    const benefitsMatch = product.benefits.some(benefit => 
      keywords.some(keyword => 
        benefit.toLowerCase().includes(keyword.toLowerCase())
      )
    );
    
    // Check if product is explicitly marked as suitable for any condition
    const explicitlyMarked = product.suitableFor.healthConditions && 
      product.suitableFor.healthConditions.some(condition => 
        conditions.includes(condition)
      );
    
    return benefitsMatch || explicitlyMarked;
  });
  
  // Sort by relevance and add recommendation reason
  return recommendations.map(product => {
    const matchedConditions = conditions.filter(condition => 
      product.suitableFor.healthConditions && 
      product.suitableFor.healthConditions.includes(condition)
    );
    
    return {
      ...product,
      relevanceScore: matchedConditions.length > 0 ? 0.95 : 0.7,
      recommendationReason: matchedConditions.length > 0 
        ? `Specifically beneficial for ${matchedConditions.join(', ')}` 
        : `May help with ${conditions.join(', ')}`
    };
  }).slice(0, 5);
}

// Seasonal Recommendations using Time-Series Analysis
function getSeasonalRecommendations(currentSeason, products) {
  // Filter products that are seasonal and match the current season
  const seasonalProducts = products.filter(product => {
    if (!product.seasonality) return false;
    
    return product.seasonality.includes(currentSeason) || 
           product.seasonality === 'All year';
  });
  
  // Sort seasonal products first, then year-round products
  const sortedProducts = [...seasonalProducts].sort((a, b) => {
    if (a.seasonality.includes(currentSeason) && !b.seasonality.includes(currentSeason)) return -1;
    if (!a.seasonality.includes(currentSeason) && b.seasonality.includes(currentSeason)) return 1;
    return 0;
  });
  
  // Add recommendation reason
  return sortedProducts.slice(0, 5).map(product => ({
    ...product,
    relevanceScore: product.seasonality.includes(currentSeason) ? 0.9 : 0.6,
    recommendationReason: product.seasonality.includes(currentSeason) 
      ? `In season during ${currentSeason}` 
      : 'Available year-round'
  }));
}

// Profession-Based Recommendations using Rule-Based Classification
function getProfessionRecommendations(profession, products) {
  if (!profession) return [];
  
  // Map professions to suitable product benefits
  const professionBenefitsMap = {
    'Software Engineer': ['brain health', 'energy', 'eye health', 'stress relief'],
    'Teacher': ['immunity', 'throat', 'energy'],
    'Athlete': ['protein', 'energy', 'recovery', 'hydration'],
    'Homemaker': ['joint health', 'energy', 'general health'],
    'Student': ['brain health', 'memory', 'concentration', 'energy'],
    'Outdoor Worker': ['hydration', 'sun protection', 'energy'],
    'Office Worker': ['eye health', 'posture', 'energy'],
    'Sedentary Worker': ['weight management', 'energy', 'heart health'],
    'Senior Citizen': ['joint health', 'heart health', 'bone health', 'memory'],
    'Growing Children': ['protein', 'calcium', 'vitamins', 'growth'],
    'Creative Worker': ['brain health', 'mood', 'energy'],
    'Physical Laborer': ['energy', 'protein', 'hydration', 'recovery'],
    'General': ['general health', 'nutrition']
  };
  
  // Get suitable keywords based on profession
  const keywords = professionBenefitsMap[profession] || 
                  professionBenefitsMap['General'];
  
  // Filter products suitable for this profession
  const recommendations = products.filter(product => {
    if (!product.suitableFor || !product.suitableFor.professions) return false;
    
    // Check if product is explicitly for this profession
    const explicitlyMarked = product.suitableFor.professions.includes(profession) || 
                             product.suitableFor.professions.includes('General');
    
    // Check if benefits align with profession needs
    const benefitsMatch = product.benefits && product.benefits.some(benefit => 
      keywords.some(keyword => 
        benefit.toLowerCase().includes(keyword.toLowerCase())
      )
    );
    
    return explicitlyMarked || benefitsMatch;
  });
  
  // Sort by relevance and add recommendation reason
  return recommendations.slice(0, 5).map(product => ({
    ...product,
    relevanceScore: product.suitableFor.professions.includes(profession) ? 0.9 : 0.7,
    recommendationReason: `Selected for ${profession}s`
  }));
}

// Cosmetic Recommendations using Content-Based Filtering
function getCosmeticRecommendations(skinType, concerns, products) {
  if (!skinType) return [];
  
  // Filter cosmetic products suitable for this skin type
  const recommendations = products.filter(product => {
    if (product.category !== 'Cosmetics') return false;
    
    if (!product.suitableFor || !product.suitableFor.skinTypes) return false;
    
    // Check if product is suitable for this skin type
    const suitableSkin = product.suitableFor.skinTypes.includes(skinType) || 
                        product.suitableFor.skinTypes.includes('All');
    
    // If concerns are specified, check if the product addresses them
    let addressesConcerns = true;
    if (concerns && concerns.length > 0 && product.suitableFor.concerns) {
      addressesConcerns = concerns.some(concern => 
        product.suitableFor.concerns.includes(concern)
      );
    }
    
    return suitableSkin && addressesConcerns;
  });
  
  // Sort by relevance and add recommendation reason
  return recommendations.map(product => ({
    ...product,
    relevanceScore: 0.85,
    recommendationReason: `Suitable for ${skinType} skin`
  }));
}

// Innovative Suggestions using Hybrid Approach
function getInnovativeRecommendations(user, preferences, products) {
  if (!user) return [];
  
  // Combine user profile data and preferences
  const userInfo = {
    ...user,
    preferences: preferences || []
  };
  
  // Weight factors for different recommendation sources
  const weights = {
    purchaseHistory: 0.4,
    bodyType: 0.2,
    healthConditions: 0.3,
    profession: 0.1
  };
  
  // Get products from user's purchase history
  const purchasedProducts = products.filter(product => 
    userInfo.purchaseHistory.includes(product.id)
  );
  
  // Get categories and complementary products from purchase history
  const purchasedCategories = purchasedProducts.map(p => p.category);
  const complementaryIds = purchasedProducts.flatMap(p => p.complementaryProducts || []);
  
  // Filter products by various criteria
  const candidateProducts = products.filter(product => 
    // Exclude products already purchased
    !userInfo.purchaseHistory.includes(product.id) &&
    // Include complementary products
    (complementaryIds.includes(product.id) ||
    // Include products in similar categories
    purchasedCategories.includes(product.category) ||
    // Include products suitable for health conditions
    (product.suitableFor && product.suitableFor.healthConditions &&
     userInfo.healthConditions && userInfo.healthConditions.some(condition => 
       product.suitableFor.healthConditions.includes(condition)
     )) ||
    // Include products suitable for profession
    (product.suitableFor && product.suitableFor.professions &&
     product.suitableFor.professions.includes(userInfo.profession))
    )
  );
  
  // Score each product
  const scoredProducts = candidateProducts.map(product => {
    let score = 0;
    
    // Score based on complementary products
    if (complementaryIds.includes(product.id)) {
      score += weights.purchaseHistory;
    }
    
    // Score based on category match
    if (purchasedCategories.includes(product.category)) {
      score += weights.purchaseHistory * 0.5;
    }
    
    // Score based on health conditions
    if (product.suitableFor && product.suitableFor.healthConditions &&
        userInfo.healthConditions && userInfo.healthConditions.some(condition => 
          product.suitableFor.healthConditions.includes(condition)
        )) {
      score += weights.healthConditions;
    }
    
    // Score based on profession
    if (product.suitableFor && product.suitableFor.professions &&
        product.suitableFor.professions.includes(userInfo.profession)) {
      score += weights.profession;
    }
    
    return {
      ...product,
      relevanceScore: score,
      recommendationReason: 'Personalized recommendation based on your profile and purchases'
    };
  });
  
  // Sort by score and return top recommendations
  return scoredProducts
    .sort((a, b) => b.relevanceScore - a.relevanceScore)
    .slice(0, 5);
}

module.exports = {
  getProductPairings,
  getHealthRecommendations,
  getDietBasedRecommendations,
  getHealthConditionRecommendations,
  getSeasonalRecommendations,
  getProfessionRecommendations,
  getCosmeticRecommendations,
  getInnovativeRecommendations
};
