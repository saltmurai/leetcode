function areAlmostEqual(s1: string, s2: string): boolean {
  if (s1 === s2) return true;

  const differences: number[] = [];

  for (let i = 0; i < s1.length; i++) {
    if (s1[i] !== s2[i]) {
      differences.push(i);
    }
  }

  // If there are exactly 2 differences, check if swapping makes them equal
  if (differences.length === 2) {
    const [i, j] = differences;
    return s1[i] === s2[j] && s1[j] === s2[i];
  }

  return false;
}

// Test cases
console.log('Test Case 1:');
console.log(areAlmostEqual('bank', 'kanb')); // Expected: true
console.log('Test Case 2:');
console.log(areAlmostEqual('attack', 'defend'));
