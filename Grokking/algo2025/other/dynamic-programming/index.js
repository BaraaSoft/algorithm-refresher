


const canSum = (target, arr) => {
    if (target === 0) return true;
    if (target < 0) return false;

    for (let num of arr) {

        if (canSum(target - num, arr)) return true
    }


    return false;

}


// console.log({ canSum: canSum(7, [5, 3, 4, 7]) })
// console.log({ canSum: canSum(7, [2, 3,5]) })
// console.log({ canSum: canSum(7, [2, 4]) })
// console.log({ canSum: canSum(7, [2, 4, 1]) })

/**********************/
/*****  howSum ********/
/**********************/

// You can return one result if found
const howSum = (target, arr, cache = {}) => {
    if (target in cache) return cache[target]
    if (target === 0) return [];
    if (target < 0) return null;

    for (let num of arr) {
        const path = howSum(target - num, arr, cache);
        if (Array.isArray(path)) {
            cache[target] = [...path, num]
            return cache[target]
        }
    }
    cache[target] = null
    return null
}

//console.log({ howSum: howSum(7, [5, 3, 4, 7]) })










/**********************/
/*****  allSum ********/
/**********************/
const allSum = (target, arr, cache = {}) => {
    if (target in cache) return cache[target];
    if (target === 0) return [];
    if (target < 0) return null;

    const res = []

    for (let num of arr) {
        const path = howSum(target - num, arr, cache);
        if (Array.isArray(path)) res.push([...path, num])
    }
    cache[target] = res
    return cache[target]
}

// console.log({ allSum: allSum(7, [5, 3, 4, 7]) })
// console.log({ allSum: allSum(300, [7, 14, 30]) })











/**********************/
/***** bestSum ********/
/**********************/

const bestSum = (target, arr, cache = {}) => {
    if (target in cache) return cache[target]
    if (target === 0) return [];
    if (target < 0) return null;
    let res = null;
    let resSize = Number.MAX_VALUE
    for (let num of arr) {

        const path = bestSum(target - num, arr, cache)


        if (Array.isArray(path)) {
            const newSum = [...path, num]
            if (newSum.length < resSize) {
                res = [...newSum]
                resSize = newSum.length
            }
        }

    }

    cache[target] = res
    return res;
}


console.log({ bestSum: bestSum(7, [5, 3, 4, 7]) })
console.log({ bestSum: bestSum(8, [2, 3, 5]) })
console.log({ bestSum: bestSum(100, [1, 2, 5, 25]) })