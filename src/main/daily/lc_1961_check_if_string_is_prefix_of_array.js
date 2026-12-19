isPrefixString = function (s, words) {
    let str = ''

    for (let word of words) {
        str += word

        if (str === s) {
            return true
        }

        if (str.length >= s.length) {
            return false
        }
    }

    return false
}

const s = "iloveleetcode", words = ["i", "love", "leetcode", "apples"]
console.log(isPrefixString(s, words))