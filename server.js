/**
 * LCS API Server
 * A simple Express server providing Longest Common Substring endpoints
 */

const express = require('express');
const cors = require('cors');
const { 
  longestCommonSubstring, 
  longestCommonSubstringAlternative,
  longestCommonSubstringMultiple 
} = require('./lcs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Root endpoint - accepts URL parameters
// Example: /?str1=hello world&str2=world
app.get('/', (req, res) => {
  const str1 = req.query.str1 || 'hello world';
  const str2 = req.query.str2 || 'world';
  const result = longestCommonSubstring(str1, str2);
  res.json({
    success: result.success,
    lcs: result.lcs,
    length: result.length
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Main LCS endpoint
app.post('/api/lcs', (req, res) => {
  try {
    const { string1, string2 } = req.body;

    // Validate input
    if (!string1 || !string2) {
      return res.status(400).json({
        success: false,
        error: 'Both string1 and string2 are required in the request body',
        example: {
          string1: 'hello world',
          string2: 'world'
        }
      });
    }

    const result = longestCommonSubstring(string1, string2);

    if (!result.success) {
      return res.status(400).json(result);
    }

    res.json(result);
  } catch (error) {
    console.error('Error in LCS endpoint:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
});

// Alternative LCS algorithm endpoint
app.post('/api/lcs/alternative', (req, res) => {
  try {
    const { string1, string2 } = req.body;

    if (!string1 || !string2) {
      return res.status(400).json({
        success: false,
        error: 'Both string1 and string2 are required'
      });
    }

    const result = longestCommonSubstringAlternative(string1, string2);
    res.json(result);
  } catch (error) {
    console.error('Error in alternative LCS endpoint:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
});

// Multiple strings LCS endpoint
app.post('/api/lcs/multiple', (req, res) => {
  try {
    const { strings } = req.body;

    if (!strings || !Array.isArray(strings) || strings.length < 2) {
      return res.status(400).json({
        success: false,
        error: 'An array of at least 2 strings is required',
        example: {
          strings: ['hello world', 'world peace', 'beautiful world']
        }
      });
    }

    const result = longestCommonSubstringMultiple(strings);
    res.json(result);
  } catch (error) {
    console.error('Error in multiple LCS endpoint:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
});

// Test endpoint (for quick testing without external tools)
app.get('/api/test/:string1/:string2', (req, res) => {
  const { string1, string2 } = req.params;
  const result = longestCommonSubstring(string1, string2);
  res.json(result);
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    success: false,
    error: 'Internal server error',
    message: err.message
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found',
    availableEndpoints: [
      'GET /',
      'GET /api/health',
      'POST /api/lcs',
      'POST /api/lcs/alternative',
      'POST /api/lcs/multiple',
      'GET /api/test/:string1/:string2'
    ]
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

module.exports = app;

