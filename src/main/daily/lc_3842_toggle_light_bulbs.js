toggleLightBulbs = function (bulbs) {
    let on = new Set()

    for (let bulb of bulbs) {
        if (on.has(bulb)) {
            on.delete(bulb)
        } else {
            on.add(bulb)
        }
    }

    return [...on].sort((a, b) => a - b)
}

const bulbs = [10, 30, 20, 10]
console.log(toggleLightBulbs(bulbs))