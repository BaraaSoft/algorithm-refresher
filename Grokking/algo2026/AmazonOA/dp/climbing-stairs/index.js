class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {

        const climb = (num,cache={})=>{
            if( num in cache) return cache[num];
            if (num === 0) return 1;
            if( num < 0) return 0;

            let count =0;

            count += climb(num -1,cache)
            count += climb(num-2,cache)

            cache[num] = count

            return count;
        }


        return climb(n)
    }
}
