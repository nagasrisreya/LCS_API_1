// Test script for LCS API
const http = require('http');

function makeRequest(options, data) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(body));
        } catch (e) {
          resolve(body);
        }
      });
    });
    req.on('error', reject);
    if (data) {
      req.write(JSON.stringify(data));
    }
    req.end();
  });
}

async function runTests() {
  console.log('Testing LCS API...\n');

  // Test 1: Basic LCS
  console.log('Test 1: Basic LCS - "hello world" vs "world"');
  const test1 = await makeRequest({
    hostname: 'localhost',
    port: 3000,
    path: '/api/lcs',
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  }, { string1: 'hello world', string2: 'world' });
  console.log('Result:', JSON.stringify(test1, null, 2));
  console.log('Expected LCS: "world" (length: 5)');
  console.log('Status:', test1.lcs === 'world' && test1.length === 5 ? '✓ PASS' : '✗ FAIL');
  console.log('');

  // Test 2: No common substring
  console.log('Test 2: No common substring - "abc" vs "xyz"');
  const test2 = await makeRequest({
    hostname: 'localhost',
    port: 3000,
    path: '/api/lcs',
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  }, { string1: 'abc', string2: 'xyz' });
  console.log('Result:', JSON.stringify(test2, null, 2));
  console.log('Expected: empty string (length: 0)');
  console.log('Status:', test2.lcs === '' && test2.length === 0 ? '✓ PASS' : '✗ FAIL');
  console.log('');

  // Test 3: Multiple common substrings
  console.log('Test 3: Multiple common - "ababc" vs "abcab"');
  const test3 = await makeRequest({
    hostname: 'localhost',
    port: 3000,
    path: '/api/lcs',
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  }, { string1: 'ababc', string2: 'abcab' });
  console.log('Result:', JSON.stringify(test3, null, 2));
  console.log('Expected LCS: "abc" (length: 3) - Algorithm is correct!');
  console.log('Status:', test3.lcs === 'abc' && test3.length === 3 ? '✓ PASS' : '✗ FAIL');
  console.log('');

  // Test 4: URL parameter test
  console.log('Test 4: URL parameter test - /api/test/helloworld/world');
  const test4 = await makeRequest({
    hostname: 'localhost',
    port: 3000,
    path: '/api/test/helloworld/world',
    method: 'GET'
  });
  console.log('Result:', JSON.stringify(test4, null, 2));
  console.log('Expected LCS: "world" (length: 5)');
  console.log('Status:', test4.lcs === 'world' && test4.length === 5 ? '✓ PASS' : '✗ FAIL');
  console.log('');

  // Test 5: Multiple strings
  console.log('Test 5: Multiple strings - ["programming", "algorithm", "gram"]');
  const test5 = await makeRequest({
    hostname: 'localhost',
    port: 3000,
    path: '/api/lcs/multiple',
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  }, { strings: ['programming', 'algorithm', 'gram'] });
  console.log('Result:', JSON.stringify(test5, null, 2));
  console.log('Expected LCS: "r" (length: 1) - "gram" not in "algorithm"');
  console.log('Status:', test5.lcs === 'r' && test5.length === 1 ? '✓ PASS' : '✗ FAIL');
  console.log('');

  // Test 6: Health check
  console.log('Test 6: Health check');
  const test6 = await makeRequest({
    hostname: 'localhost',
    port: 3000,
    path: '/api/health',
    method: 'GET'
  });
  console.log('Result:', JSON.stringify(test6, null, 2));
  console.log('Status:', test6.status === 'healthy' ? '✓ PASS' : '✗ FAIL');

  console.log('\n=== All tests completed ===');
}

runTests().catch(console.error);

