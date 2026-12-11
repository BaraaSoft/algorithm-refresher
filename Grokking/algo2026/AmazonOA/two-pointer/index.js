class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        const sorted = nums.sort((a,b)=>a-b);

        let i=0,l=0,r=0;
        let res =[]

        while(i < sorted.length-2){
            l =i+1;
            r = sorted.length-1;
            

            while( l < r ){

                const sum = (sorted[l] + sorted[r] + sorted[i]);

                if( sum > 0 ) r--;
                else if(sum < 0) l++;
                else {
                    res.push([sorted[i],sorted[l],sorted[r]])
                    r--;
                    l++;
                    while(l < r  && sorted[l] == sorted[l-1]) l++;
                }
                
            }
            i++;
            while(i < sorted.length-2 && sorted[i] === sorted[i-1])i++;
        }

        return res
    }
}
