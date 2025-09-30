const express = require('express');
const cors = require('cors');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Check if model exists
function checkModelExists() {
  const modelPath = path.join(__dirname, 'models', 'churn_model.pkl');
  return fs.existsSync(modelPath);
}

// Load model and make prediction
function predictChurn(customerData) {
  return new Promise((resolve, reject) => {
    const pythonScript = path.join(__dirname, 'scripts', 'predict.py');
    const pythonProcess = spawn('python', [pythonScript], {
      stdio: ['pipe', 'pipe', 'pipe']
    });

    // Send customer data to Python script
    pythonProcess.stdin.write(JSON.stringify(customerData));
    pythonProcess.stdin.end();

    let result = '';
    let error = '';

    pythonProcess.stdout.on('data', (data) => {
      result += data.toString();
    });

    pythonProcess.stderr.on('data', (data) => {
      error += data.toString();
    });

    pythonProcess.on('close', (code) => {
      if (code === 0) {
        try {
          const prediction = JSON.parse(result);
          resolve(prediction);
        } catch (err) {
          reject(new Error('Failed to parse prediction result'));
        }
      } else {
        reject(new Error(`Python script failed: ${error}`));
      }
    });

    pythonProcess.on('error', (err) => {
      reject(new Error(`Failed to start Python script: ${err.message}`));
    });
  });
}

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    modelLoaded: checkModelExists(),
    timestamp: new Date().toISOString()
  });
});

app.post('/api/predict', async (req, res) => {
  try {
    const customerData = req.body;
    
    if (!checkModelExists()) {
      return res.status(500).json({ 
        error: 'Model not found. Please train the model first.' 
      });
    }

    const prediction = await predictChurn(customerData);
    res.json(prediction);
  } catch (error) {
    console.error('Prediction error:', error);
    res.status(500).json({ 
      error: 'Failed to make prediction',
      details: error.message 
    });
  }
});

app.get('/api/stats', (req, res) => {
  try {
    const statsPath = path.join(__dirname, 'data', 'telecom_customers.json');
    if (fs.existsSync(statsPath)) {
      const data = JSON.parse(fs.readFileSync(statsPath, 'utf8'));
      const totalCustomers = data.length;
      const churnedCustomers = data.filter(c => c.churn === 'Yes').length;
      const churnRate = ((churnedCustomers / totalCustomers) * 100).toFixed(2);
      
      res.json({
        totalCustomers,
        churnedCustomers,
        churnRate: parseFloat(churnRate),
        avgTenure: (data.reduce((sum, c) => sum + c.tenure, 0) / totalCustomers).toFixed(1),
        avgMonthlyCharges: (data.reduce((sum, c) => sum + c.monthlyCharges, 0) / totalCustomers).toFixed(2)
      });
    } else {
      res.json({
        totalCustomers: 0,
        churnedCustomers: 0,
        churnRate: 0,
        avgTenure: 0,
        avgMonthlyCharges: 0
      });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to get statistics' });
  }
});

app.get('/api/sample-customers', (req, res) => {
  try {
    const samplePath = path.join(__dirname, 'data', 'sample_customers.json');
    if (fs.existsSync(samplePath)) {
      const sampleData = JSON.parse(fs.readFileSync(samplePath, 'utf8'));
      res.json(sampleData.slice(0, 10)); // Return first 10 customers
    } else {
      res.json([]);
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to get sample customers' });
  }
});

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'out')));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'out', 'index.html'));
  });
}

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Model loaded: ${checkModelExists()}`);
  
  if (!checkModelExists()) {
    console.log('⚠️  Model not found. Run "npm run train-model" to train the model.');
  }
});

module.exports = app; 