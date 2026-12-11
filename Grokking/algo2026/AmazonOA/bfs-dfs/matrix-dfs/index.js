// https://neetcode.io/problems/matrixDFS/question
class Solution {
    /**
     * @param {number[][]} grid
     * @returns {number}
     */
    countPaths(grid) {

        const dfs = (grid,r,c,visited={})=>{

            const ROW = grid.length;
            const COL = grid[0].length;
            const key = r+"#"+c;

            if( r< 0 || c <0 || r > ROW-1  || c > COL-1) return 0;
            if( grid[r][c] === 1 || visited[key]) return 0;
            if(r == ROW-1  && c == COL-1) return 1;

            visited[key]=true;


            let count =0;


            count += dfs(grid,r+1,c,visited)
            count += dfs(grid,r,c+1,visited)
            count += dfs(grid,r-1,c,visited)
            count += dfs(grid,r,c-1,visited)
            visited[key]=false;
            return count;

        }


        return dfs(grid,0,0,{})

    }
}
