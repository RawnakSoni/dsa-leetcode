Cashier = function (n, discount, products, prices) {
    this.n = n
    this.discount = discount
    this.count = 0
    this.priceMap = new Map()

    for (let i = 0; i < products.length; i++) {
        this.priceMap.set(products[i], prices[i])
    }
}

Cashier.prototype.getBill = function (product, amount) {
    this.count++

    let total = 0

    for (let i = 0; i < product.length; i++) {
        total += this.priceMap.get(product[i]) * amount[i]
    }

    if (this.count % this.n === 0) {
        total = total * (100 - this.discount) / 100
    }

    return total
}

const n = 3
const discount = 50
const products = [1, 2, 3, 4, 5, 6, 7]
const prices = [100, 200, 300, 400, 300, 200, 100]
const obj = new Cashier(n, discount, products, prices)

console.log(obj.getBill([1, 2], [1, 2]))
console.log(obj.getBill([3, 4], [1, 1]))
console.log(obj.getBill([5], [1]))
console.log(obj.getBill([6], [1])) 