var canMakeSubsequence = function (s, t) {
    const n = s.length

    if (n > t.length) return false

    let without = 0
    let withReplacement = 0

    for (const char of t) {

        if (
            withReplacement < n &&
            s[withReplacement] === char
        ) {
            withReplacement++
        }

        withReplacement = Math.max(
            withReplacement,
            without + 1
        )

        if (
            without < n &&
            s[without] === char
        ) {
            without++
        }

        if (withReplacement === n) return true
    }

    return false
}

const s = "cat", t = "chat"
console.log(canMakeSubsequence(s, t))