sortItems = function (n, m, group, beforeItems) {
    for (let i = 0; i < n; i++) {
        if (group[i] === -1) {
            group[i] = m++
        }
    }

    const totalGroups = m
    const groupGraph = Array.from({ length: totalGroups }, () => [])
    const itemGraph = Array.from({ length: n }, () => [])
    const groupIndegree = Array(totalGroups).fill(0)
    const itemIndegree = Array(n).fill(0)
    const groupItems = Array.from({ length: totalGroups }, () => [])

    for (let i = 0; i < n; i++) {
        groupItems[group[i]].push(i)

        for (const prev of beforeItems[i]) {
            if (group[i] === group[prev]) {
                itemGraph[prev].push(i)
                itemIndegree[i]++
            } else {
                groupGraph[group[prev]].push(group[i])
                groupIndegree[group[i]]++
            }
        }
    }

    const topoSort = (graph, indegree, nodes) => {
        const queue = []

        for (const node of nodes) {
            if (indegree[node] === 0) {
                queue.push(node)
            }
        }

        const result = []
        let head = 0

        while (head < queue.length) {
            const node = queue[head++]
            result.push(node)

            for (const next of graph[node]) {
                indegree[next]--

                if (indegree[next] === 0) {
                    queue.push(next)
                }
            }
        }

        return result.length === nodes.length ? result : []
    }

    const sortedGroups = topoSort(
        groupGraph,
        groupIndegree,
        Array.from({ length: totalGroups }, (_, i) => i)
    )

    if (sortedGroups.length !== totalGroups) return []

    const answer = []

    for (const g of sortedGroups) {
        const sortedItems = topoSort(
            itemGraph,
            itemIndegree,
            groupItems[g]
        )

        if (sortedItems.length !== groupItems[g].length) {
            return []
        }

        answer.push(...sortedItems)
    }

    return answer
}

const n = 8, m = 2, group = [-1, -1, 1, 0, 0, 1, 0, -1]
const beforeItems = [[], [6], [5], [6], [3, 6], [], [], []]
console.log(sortItems(n, m, group, beforeItems))