friendRequests = function (n, restrictions, requests) {
    const parent = Array.from({ length: n }, (_, i) => i)
    const rank = Array(n).fill(0)

    const find = (x) => {
        if (parent[x] !== x) {
            parent[x] = find(parent[x])
        }
        return parent[x]
    }

    const union = (a, b) => {
        let pa = find(a)
        let pb = find(b)

        if (pa === pb) return

        if (rank[pa] < rank[pb]) {
            parent[pa] = pb
        } else if (rank[pa] > rank[pb]) {
            parent[pb] = pa
        } else {
            parent[pb] = pa
            rank[pa]++
        }
    }

    const ans = []

    for (const [u, v] of requests) {
        const pu = find(u)
        const pv = find(v)

        if (pu === pv) {
            ans.push(true)
            continue
        }

        let valid = true

        for (const [x, y] of restrictions) {
            const px = find(x)
            const py = find(y)

            if (
                (pu === px && pv === py) ||
                (pu === py && pv === px)
            ) {
                valid = false
                break
            }
        }

        if (valid) {
            union(pu, pv)
        }

        ans.push(valid)
    }

    return ans
}

const n = 3, restrictions = [[0, 1]], requests = [[0, 2], [2, 1]]
console.log(friendRequests(n, restrictions, requests))