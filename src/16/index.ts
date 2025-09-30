// Approach 3: More intuitive recursive approach
function permuteSimple(nums: number[]): number[][] {
  if (nums.length === 0) return [[]];
  if (nums.length === 1) return [nums];

  const result: number[][] = [];

  for (let i = 0; i < nums.length; i++) {
    const current = nums[i];
    const remaining = nums.slice(0, i).concat(nums.slice(i + 1));
    const permsOfRemaining = permuteSimple(remaining);

    for (const perm of permsOfRemaining) {
      result.push([current, ...perm]);
    }
  }

  return result;
}

// Test function
function testPermutations(): void {
  console.log('Testing permutation functions...\n');

  const testCases = [[1, 2, 3], [1, 2], [1], []];

  testCases.forEach((testCase, index) => {
    console.log(`Test case ${index + 1}: [${testCase.join(', ')}]`);
    console.log('Simple recursive result:', permuteSimple(testCase));

    console.log('---');
  });
}

// Export the main function
export { permuteSimple, testPermutations };
