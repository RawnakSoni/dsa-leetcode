countBits = function (mask) {
    let count = 0

    while (mask > 0) {
        mask &= mask - 1
        count++
    }

    return count
}

maxProfit = function (n, edges, score) {
    const pre = new Array(n).fill(0)

    for (const [u, v] of edges) {
        pre[v] |= (1 << u)
    }

    const total = 1 << n
    const dp = new Array(total).fill(-1)

    dp[0] = 0

    for (let mask = 0; mask < total; mask++) {
        if (dp[mask] === -1) continue

        const pos = countBits(mask) + 1

        for (let i = 0; i < n; i++) {
            const bit = 1 << i

            if (mask & bit) continue

            if ((mask & pre[i]) !== pre[i]) continue

            const nextMask = mask | bit
            const profit = dp[mask] + score[i] * pos

            dp[nextMask] = Math.max(
                dp[nextMask],
                profit
            )
        }
    }

    return dp[total - 1]
}

const n = 2, edges = [[0, 1]], score = [2, 3]
console.log(maxProfit(n, edges, score))