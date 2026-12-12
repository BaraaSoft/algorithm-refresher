// https://neetcode.io/problems/products-of-array-discluding-self/question

class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        const leftArr= new Array(nums.length).fill(1);
        const rightArr = new Array(nums.length).fill(1);

        let left = 1
        for(let i =0;i<nums.length;i++){ 
            leftArr[i] = left * nums[i]
            left = leftArr[i]
        }

        let right =1
        for(let i =nums.length-1;i>=0;i--){
            rightArr[i] =right * nums[i]
            right = rightArr[i]
        }

        // console.log(leftArr,rightArr)
        const res =[];
        for(let i=0;i<nums.length;i++){
            const left = i-1 >=0?leftArr[i-1]:1;
            const right = i+1<nums.length?rightArr[i+1]:1;
            res[i] = left * right
        }
        return res        
    }
}
