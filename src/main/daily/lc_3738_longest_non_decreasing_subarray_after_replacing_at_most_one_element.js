longestSubarray = function (nums) {
    let n = nums.length
    let left = new Array(n).fill(1)
    let right = new Array(n).fill(1)

    for (let i = 1; i < n; i++) {
        if (nums[i] >= nums[i - 1]) {
            left[i] = left[i - 1] + 1
        }
    }

    for (let i = n - 2; i >= 0; i--) {
        if (nums[i] <= nums[i + 1]) {
            right[i] = right[i + 1] + 1
        }
    }

    let ans = Math.min(n, Math.max(...left) + 1)

    for (let i = 1; i < n - 1; i++) {
        if (nums[i - 1] <= nums[i + 1]) {
            ans = Math.max(
                ans,
                left[i - 1] + 1 + right[i + 1]
            )
        }
    }

    return ans
}

const nums = [1, 2, 3, 1, 2]
console.log(longestSubarray(nums))