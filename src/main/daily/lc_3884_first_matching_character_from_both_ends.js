firstMatchingIndex = function (s) {
    const n = s.length

    for (let i = 0; i <= Math.floor(n / 2); i++) {
        if (s[i] === s[n - i - 1]) {
            return i
        }
    }
    return -1
}

const str = 'abcacbd'
console.log(firstMatchingIndex(str))