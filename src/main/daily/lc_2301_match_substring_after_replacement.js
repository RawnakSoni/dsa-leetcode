matchReplacement = function (s, sub, mappings) {
    const map = Array.from(
        { length: 128 },
        () => new Uint8Array(128)
    )

    for (const [oldChar, newChar] of mappings) {
        map[oldChar.charCodeAt(0)][newChar.charCodeAt(0)] = 1
    }

    const n = s.length
    const m = sub.length

    for (let i = 0; i <= n - m; i++) {
        let j = 0

        for (; j < m; j++) {
            const a = sub.charCodeAt(j)
            const b = s.charCodeAt(i + j)

            if (a !== b && !map[a][b]) {
                break
            }
        }

        if (j === m) return true
    }

    return false
}

const s = "fool3e7bar", sub = "leet", mappings = [["e", "3"], ["t", "7"], ["t", "8"]]
console.log(matchReplacement(s, sub, mappings))