class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {

        const map=new Map();
        for(const num of nums) map.set(num,(map.get(num)??0)+1)

        const que = new MinPriorityQueue(([,count])=>count);

        for(let entry of map ){
            que.enqueue(entry)
            if(que.size() > k) que.dequeue()
        }

        return que.toArray().map(pair=>pair[0])
    }
}
