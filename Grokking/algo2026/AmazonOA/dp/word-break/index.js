class Solution {
    /**
     * @param {string} s
     * @param {string[]} wordDict
     * @return {boolean}
     */
    wordBreak(s, wordDict) {


        const dfs =(s,wordDict, i,cache={})=>{
            if(i === s.length) return true;
            if(i in cache) return cache[i]

            for(let word of wordDict){

                if(
                    i+word.length <= s.length &&
                    s.substring(i,i+word.length)===word
                ){
                    if(dfs(s,wordDict,i+word.length,cache))
                         return cache[i]= true;
                }
            }

           
             return cache[i]=false;

        }


        return dfs(s,wordDict,0,{})

    }
}



class Solution {
    wordBreak(s, wordDict) {
        const cache = {};

        const dfs = (i) => {
            if (i === s.length) return true;          // reached the end
            if (i in cache) return cache[i];

            for (const word of wordDict) {
                if (s.startsWith(word, i) && dfs(i + word.length)) {
                    return (cache[i] = true);
                }
            }
            return (cache[i] = false);
        };

        return dfs(0);
    }
}
