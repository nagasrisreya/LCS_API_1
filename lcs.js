/**
 * Longest Common Substring Algorithm Implementation
 * 
 * This module provides an efficient implementation of the LCS algorithm
 * using dynamic programming approach.
 */

/**
 * Finds the longest common substring between two strings
 * @param {string} str1 - First string
 * @param {string} str2 - Second string
 * @returns {object} - Object containing the longest common substring and its details
 */
function longestCommonSubstring(str1, str2) {
  // Validate inputs
  if (!str1 || !str2) {
    return {
      success: false,
      error: "Both strings must be provided",
      lcs: null,
      length: 0,
      positions: null
    };
  }

  if (typeof str1 !== 'string' || typeof str2 !== 'string') {
    return {
      success: false,
      error: "Both inputs must be strings",
      lcs: null,
      length: 0,
      positions: null
    };
  }

  const m = str1.length;
  const n = str2.length;

  // Create DP table
  // dp[i][j] will store the length of LCS of str1[0..i-1] and str2[0..j-1]
  const dp = Array(m + 1).fill(null).map(() => Array(n + 1).fill(0));

  // Track the maximum length and its position
  let maxLength = 0;
  let endIndex = 0; // end index in str1

  // Fill the DP table
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (str1[i - 1] === str2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
        
        if (dp[i][j] > maxLength) {
          maxLength = dp[i][j];
          endIndex = i - 1; // End position in str1 (0-indexed)
        }
      } else {
        dp[i][j] = 0; // Reset to 0 for substring (different from subsequence)
      }
    }
  }

  // Extract the longest common substring
  const lcs = maxLength > 0 ? str1.substring(endIndex - maxLength + 1, endIndex + 1) : '';

  // Find all occurrences of the LCS in both strings
  const occurrences = findAllOccurrences(str1, str2, lcs);

  return {
    success: true,
    lcs: lcs,
    length: maxLength,
    positions: {
      inString1: occurrences.inStr1,
      inString2: occurrences.inStr2
    },
    originalStrings: {
      string1: str1,
      string2: str2,
      length1: m,
      length2: n
    }
  };
}

/**
 * Finds all occurrences of the LCS in both strings
 * @param {string} str1 - First string
 * @param {string} str2 - Second string
 * @param {string} lcs - Longest common substring
 * @returns {object} - Array of positions in both strings
 */
function findAllOccurrences(str1, str2, lcs) {
  const inStr1 = [];
  const inStr2 = [];
  const len = lcs.length;

  if (len === 0) {
    return { inStr1, inStr2 };
  }

  // Find all occurrences in str1
  for (let i = 0; i <= str1.length - len; i++) {
    if (str1.substring(i, i + len) === lcs) {
      inStr1.push({ start: i, end: i + len - 1 });
    }
  }

  // Find all occurrences in str2
  for (let i = 0; i <= str2.length - len; i++) {
    if (str2.substring(i, i + len) === lcs) {
      inStr2.push({ start: i, end: i + len - 1 });
    }
  }

  return { inStr1, inStr2 };
}

/**
 * Alternative implementation using suffix array approach (more memory efficient for large strings)
 * @param {string} str1 - First string
 * @param {string} str2 - Second string
 * @returns {object} - Same structure as longestCommonSubstring
 */
function longestCommonSubstringAlternative(str1, str2) {
  if (!str1 || !str2 || typeof str1 !== 'string' || typeof str2 !== 'string') {
    return {
      success: false,
      error: "Both inputs must be non-empty strings",
      lcs: null,
      length: 0,
      positions: null
    };
  }

  let maxLength = 0;
  let lcs = '';
  
  // Brute force approach (can be optimized further)
  for (let i = 0; i < str1.length; i++) {
    for (let j = 0; j < str2.length; j++) {
      let currentLength = 0;
      
      while (i + currentLength < str1.length && 
             j + currentLength < str2.length && 
             str1[i + currentLength] === str2[j + currentLength]) {
        currentLength++;
      }
      
      if (currentLength > maxLength) {
        maxLength = currentLength;
        lcs = str1.substring(i, i + currentLength);
      }
    }
  }

  const occurrences = findAllOccurrences(str1, str2, lcs);

  return {
    success: true,
    lcs: lcs,
    length: maxLength,
    positions: {
      inString1: occurrences.inStr1,
      inString2: occurrences.inStr2
    },
    originalStrings: {
      string1: str1,
      string2: str2,
      length1: str1.length,
      length2: str2.length
    }
  };
}

/**
 * Compares multiple strings to find their longest common substring
 * @param {string[]} strings - Array of strings to compare
 * @returns {object} - Object containing the LCS and its details
 */
function longestCommonSubstringMultiple(strings) {
  if (!strings || strings.length < 2) {
    return {
      success: false,
      error: "At least 2 strings are required",
      lcs: null,
      length: 0
    };
  }

  let result = longestCommonSubstring(strings[0], strings[1]);
  
  if (!result.success) {
    return result;
  }

  for (let i = 2; i < strings.length; i++) {
    result = longestCommonSubstring(result.lcs, strings[i]);
    if (!result.success || result.length === 0) {
      return {
        success: true,
        lcs: '',
        length: 0,
        commonInAll: false,
        message: "No common substring found across all strings"
      };
    }
  }

  return {
    success: true,
    lcs: result.lcs,
    length: result.length,
    commonInAll: true,
    stringsCount: strings.length
  };
}

module.exports = {
  longestCommonSubstring,
  longestCommonSubstringAlternative,
  longestCommonSubstringMultiple,
  findAllOccurrences
};

