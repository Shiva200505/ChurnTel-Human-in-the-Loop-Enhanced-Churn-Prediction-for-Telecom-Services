# ChurnTel: Human-in-the-Loop Enhanced Churn Prediction for Telecom Services

An interactive web application for predicting customer churn in telecom services using machine learning with human-in-the-loop feedback mechanisms.

## 📋 Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Project Structure](#project-structure)
- [Technologies Used](#technologies-used)
- [Getting Started](#getting-started)
- [How It Works](#how-it-works)
- [API Reference](#api-reference)
- [Frontend Components](#frontend-components)
- [Backend Services](#backend-services)
- [Machine Learning Model](#machine-learning-model)
- [Troubleshooting](#troubleshooting)
- [Development Guide](#development-guide)
- [License](#license)

## 🔍 Overview

ChurnTel is a full-stack web application that helps telecom companies predict which customers are likely to leave their service (churn). It combines machine learning with human expertise to create a more accurate and actionable prediction system. The application analyzes customer data to identify patterns that indicate a high risk of churn and allows human experts to provide feedback that improves the model over time.

## ✨ Features

- 🤖 **Machine Learning Model**: Trained on telecom customer data to predict churn probability
- 👨‍💼 **Human-in-the-Loop**: Expert feedback mechanism to improve model accuracy
- 📊 **Interactive Dashboard**: Real-time analytics and insights about customer data
- 🎯 **Churn Prediction**: Predict individual customer churn probability with detailed risk factors
- 📈 **Risk Analysis**: Identify key factors contributing to churn risk
- 💡 **Recommendations**: Get actionable insights to reduce churn
- 👤 **User Authentication**: Secure login and registration system
- 👑 **Admin Panel**: Special access for administrators to manage users and view analytics
- 📱 **Responsive Design**: Works on desktop and mobile devices

![WhatsApp Image 2025-09-30 at 14 39 27_d2064d1c](https://github.com/user-attachments/assets/f8838d00-f75a-46ed-85e6-c443c87a10c7)

![WhatsApp Image 2025-09-30 at 14 38 02_94923296](https://github.com/user-attachments/assets/3451482c-911c-4312-ac79-8aed17bdf945)

<img width="2561" height="4550" alt="screencapture-localhost-3000-2025-09-30-14_43_48" src="https://github.com/user-attachments/assets/4f8c6060-0b5e-4835-b3a0-014c3a8496c0" />

## 🏗️ Project Structure

```
├── .next/                  # Next.js build output (generated)
├── app/                    # Next.js frontend application
│   ├── admin/              # Admin page for administrators
│   ├── admin-login/        # Admin login page
│   ├── analytics/          # Analytics dashboard page
│   ├── api/                # API routes for frontend
│   │   ├── health/         # Health check endpoint
│   │   └── predict/        # Prediction API endpoint
│   ├── customers/          # Customer management page
│   ├── login/              # User login page
│   ├── pending-approval/   # Page for users awaiting approval
│   ├── performance/        # Performance metrics page
│   ├── register/           # User registration page
│   ├── globals.css         # Global CSS styles
│   ├── layout.js           # Root layout component
│   └── page.js             # Main landing page
├── components/             # Reusable React components
│   ├── ChurnPredictionForm.js    # Form for entering customer data
│   ├── Dashboard.js              # Main dashboard component
│   ├── Header.js                 # Navigation header
│   ├── LoadingSpinner.js         # Loading indicator
│   ├── Notification.js           # Notification component
│   ├── PredictionResult.js       # Display prediction results
│   └── ProtectedRoute.js         # Authentication wrapper
├── context/                # React context for state management
│   └── AuthContext.js      # Authentication context
├── data/                   # Sample and training data
│   ├── sample_customers.json     # Sample customer data
│   ├── sample_predictions.json   # Sample prediction results
│   ├── telecom_customers.csv     # CSV dataset for training
│   └── telecom_customers.json    # JSON dataset for training
├── models/                 # Machine learning model files
│   ├── churn_model.pkl           # Trained model (Python pickle)
│   ├── feature_names.json        # Feature names for the model
│   ├── label_encoders.pkl        # Label encoders for categorical data
│   ├── model_results.json        # Model performance metrics
│   └── scaler.pkl                # Data scaler for preprocessing
├── scripts/                # Utility scripts
│   ├── generateData.js           # Generate sample data
│   ├── predict.py                # Python script for predictions
│   ├── trainModel.js             # JS wrapper for model training
│   └── trainModel.py             # Python script for model training
```

## 🛠️ Technologies Used

### Frontend
- **Next.js**: React framework for server-rendered applications
- **React**: JavaScript library for building user interfaces
- **Tailwind CSS**: Utility-first CSS framework
- **Chart.js & React-Chartjs-2**: Charting libraries for data visualization

### Backend
- **Express**: Web server framework for Node.js
- **Python-Shell**: Node.js library for running Python scripts

### Machine Learning
- **Python**: Programming language for data science
- **scikit-learn**: Machine learning library for Python

## 🚀 Getting Started

### Prerequisites

- **Node.js**: v16 or higher
- **Python**: v3.8 or higher
- **Required Python packages**: scikit-learn, pandas, numpy

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Shiva200505/ChurnTel-Human-in-the-Loop-Enhanced-Churn-Prediction-for-Telecom-Services.git
   cd ChurnTel-Human-in-the-Loop-Enhanced-Churn-Prediction-for-Telecom-Services
   ```

2. **Install JavaScript dependencies**
   ```bash
   npm install
   ```

3. **Install Python dependencies**
   ```bash
   pip install -r requirements.txt
   ```

### Running the Application

**Option 1: Use the setup script (Recommended)**
```bash
npm run setup
```

This will:
- Generate sample customer data
- Train the machine learning model
- Start both frontend (port 3000) and backend (port 3001) servers

**Option 2: Manual setup**
```bash
# Generate data
npm run generate-data

# Train model
npm run train-model

# Start backend server (in one terminal)
node server.js

# Start frontend (in another terminal)
npm run dev
```

## 🔄 How It Works

### User Flow

1. **User Registration/Login**
2. **Customer Data Entry**
3. **Prediction Process**
4. **Human Expert Review**
5. **Results Display**
6. **Feedback Collection**
7. **Model Improvement**

### Human-in-the-Loop Process

1. **Initial Prediction**: ML model makes initial churn prediction
2. **Expert Review**: Human experts review predictions
3. **Feedback Collection**: Experts provide feedback on predictions
4. **Model Retraining**: Feedback is used to retrain and improve the model
5. **Continuous Improvement**: Process repeats, creating a feedback loop

## 📡 API Reference

### Frontend API Routes (Next.js - Port 3000)

#### `GET /api/health`
- Health check endpoint to verify frontend is running

#### `POST /api/predict`
- Proxy endpoint that forwards prediction requests to backend

### Backend API Endpoints (Express - Port 3001)

#### `GET /api/health`
- Health check endpoint to verify backend is running

#### `POST /api/predict`
- Process prediction requests using the ML model

#### `POST /api/feedback`
- Collect human expert feedback on predictions

#### `GET /api/stats`
- Retrieve customer statistics and model performance

## 🧩 Frontend Components

- **ChurnPredictionForm.js**: Form for entering customer data
- **Dashboard.js**: Main dashboard component
- **PredictionResult.js**: Display prediction results
- **FeedbackForm.js**: Collect expert feedback on predictions

## 🧠 Machine Learning Model

### Model Overview
- **Algorithm**: Random Forest Classifier
- **Features**: 19 customer attributes
- **Accuracy**: ~87% on test data
- **Training Data**: 7,043 customer records

### Human-in-the-Loop Enhancement
- Expert feedback is weighted and incorporated into the model
- Continuous learning from human expertise
- Improved accuracy over time

## 🔧 Troubleshooting

Common issues and their solutions are documented in the [Troubleshooting Guide](https://github.com/Shiva200505/ChurnTel-Human-in-the-Loop-Enhanced-Churn-Prediction-for-Telecom-Services/wiki/Troubleshooting).

## 👨‍💻 Development Guide

Guidelines for contributing to the project are available in the [Development Guide](https://github.com/Shiva200505/ChurnTel-Human-in-the-Loop-Enhanced-Churn-Prediction-for-Telecom-Services/wiki/Development-Guide).

Created with by [Shiva](https://github.com/Shiva200505)

