// 🧩 Problem

// Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

// You may assume that each input would have exactly one solution, and you may not use the same element twice.

// ✅ Optimal Solution (O(n) time, O(n) space)

// We’ll use a hash map to store each number’s complement as we iterate.

// 💡 Logic:

// For each number num at index i:

// Compute complement = target - num.

// If complement already exists in the map → we found the pair.

// Otherwise, store num with its index in the map.

function twoSum(nums, target) {
  const seen = new Map(); // to store number → index mapping

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];

    if (seen.has(complement)) {
      return [seen.get(complement), i];
    }

    seen.set(nums[i], i);
  }
}
