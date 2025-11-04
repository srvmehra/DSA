function threeSum(nums) {
  const result = []
  nums.sort((a, b) => a - b) // sort array to use two-pointer technique

  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue // skip duplicates for i

    let left = i + 1
    let right = nums.length - 1

    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right]

      if (sum === 0) {
        result.push([nums[i], nums[left], nums[right]])
        left++
        right--

        // skip duplicates for left and right
        while (left < right && nums[left] === nums[left - 1]) left++
        while (left < right && nums[right] === nums[right + 1]) right--
      } else if (sum < 0) {
        left++
      } else {
        right--
      }
    }
  }

  return result
}

// Example usage:
console.log(threeSum([-1, 0, 1, 2, -1, -4]))
// Output: [[-1, -1, 2], [-1, 0, 1]]
