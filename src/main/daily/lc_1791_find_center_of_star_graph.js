findCenter = function (edges) {
    const [a, b] = edges[0]
    const [c, d] = edges[1]

    if (a === c || a === d) {
        return a
    }

    return b
}

const edges = [[1, 2], [2, 3], [4, 2]]
console.log(findCenter(edges))