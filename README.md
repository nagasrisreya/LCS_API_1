# LCS API

A backend Node.js project implementing the Longest Common Substring (LCS) algorithm.

## Overview

This project provides a RESTful API to find the longest common substring between strings using dynamic programming. It includes multiple algorithms and endpoints for different use cases.

## Installation

1. Clone the repository (or use the files provided)
2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Server

```bash
# Start the server
npm start

# Or run in development mode
npm run dev
```

The server will start on `http://localhost:3000`

## API Endpoints

### 1. Health Check
```http
GET /api/health
```
Returns the health status of the server.

### 2. Find LCS Between Two Strings (Main Endpoint)
```http
POST /api/lcs
Content-Type: application/json

{
  "string1": "hello world",
  "string2": "world"
}
```

**Response:**
```json
{
  "success": true,
  "lcs": "world",
  "length": 5,
  "positions": {
    "inString1": [{"start": 6, "end": 10}],
    "inString2": [{"start": 0, "end": 4}]
  },
  "originalStrings": {
    "string1": "hello world",
    "string2": "world",
    "length1": 11,
    "length2": 5
  }
}
```

### 3. Alternative Algorithm
```http
POST /api/lcs/alternative
Content-Type: application/json

{
  "string1": "hello world",
  "string2": "world"
}
```

### 4. Multiple Strings LCS
```http
POST /api/lcs/multiple
Content-Type: application/json

{
  "strings": ["hello world", "world peace", "beautiful world"]
}
```

### 5. Quick Test (URL Parameters)
```http
GET /api/test/hello/world
```

## Algorithm Details

The main implementation uses **Dynamic Programming** with O(m*n) time complexity and O(m*n) space complexity, where m and n are the lengths of the input strings.

### Dynamic Programming Approach:
1. Create a 2D DP table where `dp[i][j]` represents the length of LCS of `str1[0..i-1]` and `str2[0..j-1]`
2. If characters match, `dp[i][j] = dp[i-1][j-1] + 1`
3. If characters don't match, `dp[i][j] = 0` (since we're finding substrings, not subsequences)
4. Track the maximum value and its position

### Complexity Analysis:
- **Time Complexity:** O(m × n)
- **Space Complexity:** O(m × n)
- **Auxiliary Space:** O(1) if we only track the current row

## Testing the API

### Using curl:

```bash
# Basic LCS test
curl -X POST http://localhost:3000/api/lcs \
  -H "Content-Type: application/json" \
  -d '{"string1": "hello world", "string2": "world"}'

# Test with different strings
curl -X POST http://localhost:3000/api/lcs \
  -H "Content-Type: application/json" \
  -d '{"string1": "abcdef", "string2": "xyzabc"}'

# Multiple strings
curl -X POST http://localhost:3000/api/lcs/multiple \
  -H "Content-Type: application/json" \
  -d '{"strings": ["programming", "algorithm", "gram"]}'

# URL parameter test
curl http://localhost:3000/api/test/hello/world
```

### Using JavaScript/Node.js:

```javascript
const response = await fetch('http://localhost:3000/api/lcs', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    string1: 'hello world',
    string2: 'world'
  })
});

const result = await response.json();
console.log(result);
// Output: { success: true, lcs: 'world', length: 5, ... }
```

## Project Structure

```
lcs-api/
├── package.json      # Project dependencies and scripts
├── server.js         # Express server with API endpoints
├── lcs.js           # LCS algorithm implementation
└── README.md        # This file
```

## Dependencies

- **express**: Web framework for Node.js
- **cors**: Enable Cross-Origin Resource Sharing

## Features

✅ Find longest common substring between two strings  
✅ Support for multiple strings (find common across all)  
✅ Returns position information of the substring  
✅ Alternative algorithm implementation  
✅ Multiple API endpoints for different use cases  
✅ Input validation and error handling  
✅ Health check endpoint  
✅ Comprehensive logging  

## Examples

### Example 1: Basic
```json
// Request
{
  "string1": "hello world",
  "string2": "world"
}

// Response
{
  "success": true,
  "lcs": "world",
  "length": 5
}
```

### Example 2: No Common Substring
```json
// Request
{
  "string1": "abc",
  "string2": "xyz"
}

// Response
{
  "success": true,
  "lcs": "",
  "length": 0
}
```

### Example 3: Multiple Common Substrings of Same Length
```json
// Request
{
  "string1": "ababc",
  "string2": "abcab"
}

// Response
{
  "success": true,
  "lcs": "ab",
  "length": 2
}
```

## License

ISC

