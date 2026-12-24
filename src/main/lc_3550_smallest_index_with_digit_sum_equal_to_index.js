smallestIndex = function (nums) {

    digSum = function (num) {
        let sum = 0
        while (num > 0) {
            sum = sum + num % 10
            num = Math.floor(num / 10)
        }
        return sum
    }

    for (let i = 0; i < nums.length; i++) {
        if (digSum(nums[i]) == i) {
            return i
        }
    }

    return -1
}

const nums = [1, 10, 11]
console.log(smallestIndex(nums))