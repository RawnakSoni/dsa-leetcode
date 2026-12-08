minimumAverageDifference = function (nums) {
    const n = nums.length
    let totalSum = nums.reduce((sum, num) => sum + num, 0)
    let leftSum = 0
    let minDiff = Infinity
    let result = 0

    for (let i = 0; i < n; i++) {
        leftSum += nums[i]
        totalSum -= nums[i]

        const leftAvg = Math.floor(leftSum / (i + 1))
        const rightAvg = i === n - 1
            ? 0
            : Math.floor(totalSum / (n - i - 1))

        const diff = Math.abs(leftAvg - rightAvg)

        if (diff < minDiff) {
            minDiff = diff
            result = i
        }
    }

    return result
}

const nums = [2, 5, 3, 9, 5, 3]
console.log(minimumAverageDifference(nums))