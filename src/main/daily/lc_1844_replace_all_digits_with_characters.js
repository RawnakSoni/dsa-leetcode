replaceDigits = function (s) {
    const arr = s.split('')

    for (let i = 1; i < arr.length; i += 2) {
        const charCode = arr[i - 1].charCodeAt(0)
        const shift = Number(arr[i])

        arr[i] = String.fromCharCode(charCode + shift)
    }

    return arr.join('')
}

const s = "a1c1e1"
console.log(replaceDigits(s))