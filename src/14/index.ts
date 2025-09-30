/**
 * LeetCode 1160 - Find Words That Can Be Formed by Characters
 *
 * You are given an array of strings words and a string chars.
 * A string is good if it can be formed by characters from chars (each character can only be used once).
 * Return the sum of lengths of all good strings in words.
 *
 * Example 1:
 * Input: words = ["cat","bt","hat","tree"], chars = "atach"
 * Output: 6
 * Explanation: The strings that can be formed are "cat" and "hat" so the answer is 3 + 3 = 6.
 *
 * Example 2:
 * Input: words = ["hello","world","leetcode"], chars = "welldonehoneyr"
 * Output: 10
 * Explanation: The strings that can be formed are "hello" and "world" so the answer is 5 + 5 = 10.
 */

function countCharacters(words: string[], chars: string): number {
  // Create a frequency map for the available characters
  const charCount = new Map<string, number>();
  for (const char of chars) {
    charCount.set(char, (charCount.get(char) || 0) + 1);
  }

  let totalLength = 0;

  // Check each word
  for (const word of words) {
    if (canFormWord(word, charCount)) {
      totalLength += word.length;
    }
  }

  return totalLength;
}

function canFormWord(word: string, charCount: Map<string, number>): boolean {
  // Create a frequency map for the word
  const wordCount = new Map<string, number>();
  for (const char of word) {
    wordCount.set(char, (wordCount.get(char) || 0) + 1);
  }

  // Check if we have enough characters to form the word
  for (const [char, count] of wordCount) {
    if (!charCount.has(char) || charCount.get(char)! < count) {
      return false;
    }
  }

  return true;
}
// Test cases
console.log('Test Case 1:');
console.log(countCharacters(['cat', 'bt', 'hat', 'tree'], 'atach')); // Expected: 6

console.log('Test Case 2:');
console.log(countCharacters(['hello', 'world', 'leetcode'], 'welldonehoneyr')); // Expected: 10

console.log('Test Case 3:');
console.log(
  countCharacters(
    ['dyiclysmffuhibgfvapygkorkuhn', 'oza', 'npgxmyirtaq'],
    'eaqhjimlpgtrfreyxlwctegbgqgv',
  ),
); // Expected: 0

export { countCharacters };
