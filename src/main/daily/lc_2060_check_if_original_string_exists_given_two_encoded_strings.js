possiblyEquals = function (s1, s2) {
    const n = s1.length
    const m = s2.length
    let memo = new Map()

    const dfs = (i, j, diff) => {
        if (i === n && j === m) {
            return diff === 0
        }

        let key = `${i},${j},${diff}`

        if (memo.has(key)) {
            return memo.get(key)
        }

        let num = 0

        for (let k = i; k < n && k < i + 3; k++) {
            if (s1[k] < '0' || s1[k] > '9') break

            num = num * 10 + Number(s1[k])

            if (dfs(k + 1, j, diff + num)) {
                memo.set(key, true)
                return true
            }
        }

        num = 0

        for (let k = j; k < m && k < j + 3; k++) {
            if (s2[k] < '0' || s2[k] > '9') break

            num = num * 10 + Number(s2[k])

            if (dfs(i, k + 1, diff - num)) {
                memo.set(key, true)
                return true
            }
        }

        if (diff > 0 && j < m &&
            s2[j] >= 'a' && s2[j] <= 'z') {

            if (dfs(i, j + 1, diff - 1)) {
                memo.set(key, true)
                return true
            }
        }


        if (diff < 0 && i < n &&
            s1[i] >= 'a' && s1[i] <= 'z') {

            if (dfs(i + 1, j, diff + 1)) {
                memo.set(key, true)
                return true
            }
        }

        if (
            diff === 0 &&
            i < n && j < m &&
            s1[i] >= 'a' && s1[i] <= 'z' &&
            s2[j] >= 'a' && s2[j] <= 'z' &&
            s1[i] === s2[j]
        ) {
            if (dfs(i + 1, j + 1, 0)) {
                memo.set(key, true)
                return true
            }
        }

        memo.set(key, false)
        return false
    }

    return dfs(0, 0, 0)
}

const s1 = "internationalization", s2 = "i18n"