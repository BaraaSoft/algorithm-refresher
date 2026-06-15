/**
 * @param {number[]} w
 */
var Solution = function(w) {
    let sum = 0;
    this.arr = w.map((num)=>{
        sum += num 
        return sum
    },0)
};

/**
 * @return {number}
 */
Solution.prototype.pickIndex = function() {

    const arr = this.arr;
    let start = 0;
    let end = this.arr.length-1;

    const target = Math.random() * arr.at(-1)

    while(start < end){
        const mid = Math.floor((start+end)/2)
        if(arr[mid] < target ){
            start = mid +1
        }else end = mid;
    }
    return start
};