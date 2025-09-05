export function descendingOrder(n: number) {
    return parseInt(("" + n).split("").sort().reverse().join(""))
}

export function createPhoneNumber(numbers: number[]): string {
    numbers = numbers.reverse()
    function group(ns: number[], size: number): string {
        let str = ""
        for (let i = 0; i < size; i++) {
            str += "" + ns.pop()
        }
        return str
    }

    const str = `(${group(numbers, 3)}) ${group(numbers,3)}-${group(numbers,4)}`

    return str
}

export function countBits(n: number): number{
    const bitarr: number[] = []
    while(Math.floor(n) != 0){
        bitarr.push(n % 2)
        n = n / 2
    }
    const bits = bitarr.reduce((acc, value) => {
        acc += Math.floor(value)
        return acc
    }, 0)
    return bits
}