let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

const average = (arr) => {
    if (arr.length === 0) {
        return 'Не передали числа'
    }
    let num = 0;
    let count = 0
    for (const i of arr) {
        if (i % 2 === 0) {
            num += i
            count++
        }
    }
    return num / count
}

console.log(average([]));
// console.log('Hello world'.length);   
