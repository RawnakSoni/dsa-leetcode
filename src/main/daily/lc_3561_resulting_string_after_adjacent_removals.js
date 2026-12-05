resultingString = function (s) {
    const stack = []

    for (const char of s) {
        if (stack.length) {
            const diff = Math.abs(
                stack[stack.length - 1].charCodeAt(0) -
                char.charCodeAt(0)
            )

            if (diff === 1 || diff === 25) {
                stack.pop()
                continue
            }
        }
        stack.push(char)
    }

    return stack.join('')
}

const s = "abc"
console.log(resultingString(s))