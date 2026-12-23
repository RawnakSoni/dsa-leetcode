appealSum = function (s) {
    let n = s.length
    let lastSeen = new Array(26).fill(-1)
    let result = 0

    for (let i = 0; i < n; i++) {
        let index = s.charCodeAt(i) - 97

        let prev = lastSeen[index]

        let contribution = (i - prev) * (n - i)

        result += contribution

        lastSeen[index] = i
    }

    return result
}

const s = "abbca"
console.log(appealSum(s))