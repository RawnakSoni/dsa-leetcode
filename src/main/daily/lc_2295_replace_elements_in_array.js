arrayChange = function (nums, operations) {
    const map = new Map()

    for (let i = 0; i < nums.length; i++) {
        map.set(nums[i], i)
    }

    for (const [x, y] of operations) {
        const index = map.get(x)

        nums[index] = y
        map.set(y, index)
        map.delete(x)
    }

    return nums
}

const nums = [1, 2, 4, 6], operations = [[1, 3], [4, 7], [6, 1]]
console.log(arrayChange(nums, operations))