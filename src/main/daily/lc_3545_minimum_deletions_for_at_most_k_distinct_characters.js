minDeletion = function (s, k) {
    let freq = new Map()

    for (let char of s) {
        freq.set(char, (freq.get(char) || 0) + 1)
    }

    if (freq.size <= k) return 0

    let counts = [...freq.values()].sort((a, b) => a - b)
    let deletions = 0
    let remove = freq.size - k

    for (let i = 0; i < remove; i++) {
        deletions += counts[i]
    }

    return deletions
}

const s = "abc", k = 2
console.log(minDeletion(s, k))