validArrangement = function (pairs) {
    const graph = new Map()
    const degree = new Map()

    for (const [u, v] of pairs) {
        if (!graph.has(u)) graph.set(u, [])
        graph.get(u).push(v)

        degree.set(u, (degree.get(u) || 0) + 1)
        degree.set(v, (degree.get(v) || 0) - 1)
    }

    let start = pairs[0][0]

    for (const [node, diff] of degree) {
        if (diff === 1) {
            start = node
            break
        }
    }

    const stack = [start]
    const path = []

    while (stack.length) {
        const node = stack[stack.length - 1]
        const edges = graph.get(node)

        if (edges && edges.length > 0) {
            stack.push(edges.pop())
        } else {
            path.push(stack.pop())
        }
    }

    path.reverse()

    const result = []

    for (let i = 0; i < path.length - 1; i++) {
        result.push([path[i], path[i + 1]])
    }

    return result
}

const pairs = [[5, 1], [4, 5], [11, 9], [9, 4]]
console.log(validArrangement(pairs))