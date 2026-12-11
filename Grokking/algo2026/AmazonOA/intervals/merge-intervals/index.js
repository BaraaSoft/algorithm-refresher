class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number[][]}
     */
    merge(intervals) {

        // 1,4 2,3

        const stack=[];
        const sortedIntervals = intervals.sort((a,b)=>a[0]-b[0]);
        for(const [start,end] of sortedIntervals){

            if(stack.length==0) stack.push([start,end]);
            else{
               const [stStart,stEnd] =stack.at(-1);
               if(start >= stStart && start <= stEnd){
                stack.pop();
                stack.push([stStart,Math.max(stEnd,end)])
               }else stack.push([start,end])
            }
        }

        return stack

    }
}