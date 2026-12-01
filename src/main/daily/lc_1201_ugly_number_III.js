nthUglyNumber = function (n, a, b, c) {
    const gcd = (x, y) => {
        return y === 0 ? x : gcd(y, x % y)
    }

    const lcm = (x, y) => {
        return (x / gcd(x, y)) * y
    }

    const ab = lcm(a, b)
    const ac = lcm(a, c)
    const bc = lcm(b, c)
    const abc = lcm(ab, c)

    const count = (num) => {
        return Math.floor(num / a) +
            Math.floor(num / b) +
            Math.floor(num / c) -
            Math.floor(num / ab) -
            Math.floor(num / ac) -
            Math.floor(num / bc) +
            Math.floor(num / abc)
    }

    let left = 1
    let right = 2 * 10 ** 9

    while (left < right) {
        const mid = left + Math.floor((right - left) / 2)

        if (count(mid) >= n) {
            right = mid
        } else {
            left = mid + 1
        }
    }

    return left
}

const n = 3, a = 2, b = 3, c = 5
console.log(nthUglyNumber(n, a, b, c))