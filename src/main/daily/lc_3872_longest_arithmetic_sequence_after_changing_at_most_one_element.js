longestArithmetic = function (nums) {
    const n = nums.length
    let left = new Array(n).fill(2)
    let right = new Array(n).fill(2)

    left[0] = 1
    right[n - 1] = 1

    for (let i = 2; i < n; i++) {
        if (
            nums[i] - nums[i - 1] ===
            nums[i - 1] - nums[i - 2]
        ) {
            left[i] = left[i - 1] + 1
        }
    }

    for (let i = n - 3; i >= 0; i--) {
        if (
            nums[i + 1] - nums[i] ===
            nums[i + 2] - nums[i + 1]
        ) {
            right[i] = right[i + 1] + 1
        }
    }

    let ans = Math.max(left[n - 2], right[1]) + 1

    for (let i = 1; i < n - 1; i++) {
        let diff = nums[i + 1] - nums[i - 1]
        let best = Math.max(
            left[i - 1],
            right[i + 1]
        ) + 1

        if (diff % 2 === 0) {
            diff /= 2
            let l = 1
            let r = 1

            if (
                i > 1 &&
                nums[i - 1] - nums[i - 2] === diff
            ) {
                l = left[i - 1]
            }

            if (
                i + 2 < n &&
                nums[i + 2] - nums[i + 1] === diff
            ) {
                r = right[i + 1]
            }

            best = Math.max(best, l + r + 1)
        }

        ans = Math.max(ans, best)
    }

    return ans
}

const nums = [9, 7, 5, 10, 1]
console.log(longestArithmetic(nums))