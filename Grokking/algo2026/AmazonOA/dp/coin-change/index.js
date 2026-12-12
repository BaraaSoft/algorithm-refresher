class Solution {
    /**
     * @param {number[]} coins
     * @param {number} amount
     * @return {number}
     */
    coinChange(coins, amount) {
        if(amount === 0)return 0


        const change = (coins,amount,cache={})=>{
            if(amount in cache)return cache[amount]
            if(amount === 0) return 0;
            if(amount < 0) return null;

            let few = null
            for(let coin of coins){
                const remain = amount - coin;
                const ch = change(coins,remain,cache);
                if(ch !== null){
                    few = Math.min(few??Infinity,ch+1);
                }
            }
            cache[amount]= few
            return few;
        }

        return change(coins,amount,{})??-1;

    }
}
