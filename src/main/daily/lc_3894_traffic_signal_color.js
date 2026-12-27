trafficSignal = function (timer) {
    if (timer === 0) return "Green"
    if (timer === 30) return "Orange"
    if (timer > 30 && timer <= 90) return "Red"

    return "Invalid"
}

const timer = 60
const color = trafficSignal(timer)