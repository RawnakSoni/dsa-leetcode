minLights = function (lights) {
    const n = lights.length
    const diff = Array(n).fill(0)

    for (let i = 0; i < n; i++) {
        const v = lights[i]

        if (v > 0) {
            const l = Math.max(0, i - v)
            const r = Math.min(n - 1, i + v)

            diff[l]++
            if (r + 1 < n) {
                diff[r + 1]--
            }
        }
    }

    let coverage = 0
    let count = 0
    let ans = 0

    for (let i = 0; i < n; i++) {
        coverage += diff[i]

        if (coverage === 0) {
            count++
        } else {
            ans += Math.ceil(count / 3)
            count = 0
        }
    }

    ans += Math.ceil(count / 3)
    return ans
}

const lights = [0, 0, 0, 0]
console.log(minLights(lights))