# FARM2BAG

## Overview
FARM2BAG addresses cold-start and relevance degradation in grocery recommendations by engineering a multi-algorithm hybrid pipeline. This solution converges behavioural, contextual, and domain intelligence into a unified inference layer.

## Core Features & Algorithms
- **Demographic Segmentation:** Utilizing K-Means (K=3) to cluster user demographics.
- **Association Rule Mining:** Implementing Apriori and FP-Growth algorithms to find frequent itemsets and associations.
- **Collaborative Filtering:** Providing personalized recommendations based on user interaction histories.
- **Medical Condition Extraction:** Employing NLP-driven approaches to extract relevant medical condition constraints and tailor dietary recommendations appropriately.

## Tech Stack
- **Languages & Frameworks:** Python, Flask, JavaScript, HTML/CSS
- **Data Science & ML:** Pandas, NumPy, Scikit-learn, MLxtend, spaCy
- **Database:** Vector DB

## Project Structure
- `backend/`: Contains the server and recommendation algorithms.
- `client/`: The frontend user interface.

## Getting Started
Detailed instructions for setting up the environment and running the application can be found in the respective directories.
