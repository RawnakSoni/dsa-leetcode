findFarmland = function (land) {
    let m = land.length
    let n = land[0].length
    let result = []

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {

            if (land[i][j] === 1) {
                let bottom = i
                let right = j

                while (bottom + 1 < m && land[bottom + 1][j] === 1) {
                    bottom++
                }

                while (right + 1 < n && land[i][right + 1] === 1) {
                    right++
                }

                result.push([i, j, bottom, right])

                for (let r = i; r <= bottom; r++) {
                    for (let c = j; c <= right; c++) {
                        land[r][c] = 0
                    }
                }
            }
        }
    }

    return result
}

const land = [[1, 0, 0], [0, 1, 1], [0, 1, 1]]
console.log(findFarmland(land))