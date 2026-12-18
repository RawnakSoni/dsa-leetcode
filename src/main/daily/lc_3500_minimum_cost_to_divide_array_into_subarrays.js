minimumCost = function (nums, cost, k) {
    const n = nums.length
    let prefixNums = new Array(n + 1).fill(0)
    let prefixCost = new Array(n + 1).fill(0)

    for (let i = 0; i < n; i++) {
        prefixNums[i + 1] = prefixNums[i] + nums[i]
        prefixCost[i + 1] = prefixCost[i] + cost[i]
    }

    let dp = new Array(n + 1).fill(Infinity)

    dp[n] = 0

    for (let i = n - 1; i >= 0; i--) {
        for (let j = i; j < n; j++) {

            let currentCost =
                prefixNums[j + 1] *
                (prefixCost[j + 1] - prefixCost[i]) +
                k * (prefixCost[n] - prefixCost[i]) +
                dp[j + 1]

            dp[i] = Math.min(dp[i], currentCost)
        }
    }

    return dp[0]
}

const nums = [3, 1, 4], cost = [4, 6, 6], k = 1
console.log(minimumCost(nums, cost, k))