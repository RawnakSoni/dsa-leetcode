smallestStringWithSwaps = function (s, pairs) {
    const n = s.length
    const parent = Array.from({ length: n }, (_, i) => i)
    const rank = Array(n).fill(0)

    const find = (x) => {
        if (parent[x] !== x) {
            parent[x] = find(parent[x])
        }
        return parent[x]
    }

    const union = (x, y) => {
        let px = find(x)
        let py = find(y)

        if (px === py) return

        if (rank[px] < rank[py]) {
            parent[px] = py
        } else if (rank[px] > rank[py]) {
            parent[py] = px
        } else {
            parent[py] = px
            rank[px]++
        }
    }

    for (const [a, b] of pairs) {
        union(a, b)
    }


    const groups = new Map()

    for (let i = 0; i < n; i++) {
        const root = find(i)

        if (!groups.has(root)) {
            groups.set(root, [])
        }

        groups.get(root).push(s[i])
    }

    for (const chars of groups.values()) {
        chars.sort()
    }

    const result = []

    for (let i = 0; i < n; i++) {
        const root = find(i)
        result.push(groups.get(root).shift())
    }
    return result.join('')
}

const s = "dcab", pairs = [[0, 3], [1, 2]]
console.log(smallestStringWithSwaps(s, pairs))