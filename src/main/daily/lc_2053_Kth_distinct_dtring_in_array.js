kthDistinct = function (arr, k) {
    const freq = new Map()

    for (const str of arr) {
        freq.set(str, (freq.get(str) || 0) + 1)
    }

    for (const str of arr) {
        if (freq.get(str) === 1) {
            k--

            if (k === 0) {
                return str
            }
        }
    }

    return ""
}

const arr = ["d", "b", "c", "b", "c", "a"], k = 2
console.log(kthDistinct(arr, k)) 