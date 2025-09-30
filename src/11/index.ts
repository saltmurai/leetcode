/**
 * Check if s2 contains a permutation of s1
 *
 * A permutation of s1 means any rearrangement of characters in s1.
 * We need to find if any substring of s2 with length equal to s1
 * contains exactly the same characters with the same frequencies.
 *
 * Approach: Sliding Window with Character Frequency
 * 1. Count frequency of characters in s1
 * 2. Use a sliding window of size s1.length on s2
 * 3. For each window, check if character frequencies match
 *
 * Time Complexity: O(n) where n is length of s2
 * Space Complexity: O(k) where k is number of unique characters in s1
 */

function checkInclusion(s1: string, s2: string): boolean {
  if (s1.length > s2.length) {
    return false;
  }

  // Count frequency of characters in s1
  const s1Count = new Map<string, number>();
  for (const char of s1) {
    s1Count.set(char, (s1Count.get(char) || 0) + 1);
  }

  const windowSize = s1.length;
  const s2Count = new Map<string, number>();

  // Initialize the first window
  for (let i = 0; i < windowSize; i++) {
    const char = s2[i];
    s2Count.set(char, (s2Count.get(char) || 0) + 1);
  }

  // Helper function to check if two frequency maps are equal
  const mapsEqual = (
    map1: Map<string, number>,
    map2: Map<string, number>,
  ): boolean => {
    if (map1.size !== map2.size) return false;

    for (const [key, value] of map1) {
      if (map2.get(key) !== value) return false;
    }
    return true;
  };

  // Check the first window
  if (mapsEqual(s1Count, s2Count)) {
    return true;
  }

  // Slide the window through s2
  for (let i = windowSize; i < s2.length; i++) {
    // Add new character (right side of window)
    const newChar = s2[i];
    s2Count.set(newChar, (s2Count.get(newChar) || 0) + 1);

    // Remove old character (left side of window)
    const oldChar = s2[i - windowSize];
    const oldCharCount = s2Count.get(oldChar)!;
    if (oldCharCount === 1) {
      s2Count.delete(oldChar);
    } else {
      s2Count.set(oldChar, oldCharCount - 1);
    }

    // Check if current window matches s1's character frequency
    if (mapsEqual(s1Count, s2Count)) {
      return true;
    }
  }

  return false;
}

// Alternative approach using array for better performance when dealing with lowercase letters only
function checkInclusionOptimized(s1: string, s2: string): boolean {
  if (s1.length > s2.length) {
    return false;
  }

  // Use arrays for frequency counting (assuming lowercase letters a-z)
  const s1Count = new Array(26).fill(0);
  const s2Count = new Array(26).fill(0);

  const getCharCode = (char: string) => char.charCodeAt(0) - 97; // 'a' = 97

  // Count frequencies in s1 and initial window of s2
  for (let i = 0; i < s1.length; i++) {
    s1Count[getCharCode(s1[i])]++;
    s2Count[getCharCode(s2[i])]++;
  }

  // Helper function to compare arrays
  const arraysEqual = (arr1: number[], arr2: number[]): boolean => {
    for (let i = 0; i < 26; i++) {
      if (arr1[i] !== arr2[i]) return false;
    }
    return true;
  };

  // Check first window
  if (arraysEqual(s1Count, s2Count)) {
    return true;
  }

  // Slide the window
  for (let i = s1.length; i < s2.length; i++) {
    // Add new character
    s2Count[getCharCode(s2[i])]++;
    // Remove old character
    s2Count[getCharCode(s2[i - s1.length])]--;

    if (arraysEqual(s1Count, s2Count)) {
      return true;
    }
  }

  return false;
}

// Test cases
function runTests() {
  console.log('Testing checkInclusion function:');

  const testCases = [
    { s1: 'ab', s2: 'eidbaooo', expected: true },
    { s1: 'ab', s2: 'eidboaoo', expected: false },
    { s1: 'abc', s2: 'bca', expected: true },
    { s1: 'abc', s2: 'cab', expected: true },
    { s1: 'abc', s2: 'def', expected: false },
    { s1: 'adc', s2: 'dcda', expected: true },
    { s1: 'hello', s2: 'ooolleoooleh', expected: false },
    { s1: 'abc', s2: 'ccccbbbbaaaa', expected: false },
    { s1: 'a', s2: 'ab', expected: true },
    { s1: 'ab', s2: 'a', expected: false },
  ];

  testCases.forEach(({ s1, s2, expected }, index) => {
    const result1 = checkInclusion(s1, s2);
    const result2 = checkInclusionOptimized(s1, s2);

    console.log(`Test ${index + 1}:`);
    console.log(`  s1: "${s1}", s2: "${s2}"`);
    console.log(`  Expected: ${expected}`);
    console.log(
      `  Map approach: ${result1} ${result1 === expected ? '✓' : '✗'}`,
    );
    console.log(
      `  Array approach: ${result2} ${result2 === expected ? '✓' : '✗'}`,
    );
    console.log();
  });
}

// Export the main function
export { checkInclusion, checkInclusionOptimized };

// Run tests if this file is executed directly
if (require.main === module) {
  runTests();
}
