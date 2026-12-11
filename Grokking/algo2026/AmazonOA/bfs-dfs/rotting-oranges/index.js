/**
 * @param {number[][]} grid
 * @return {number}
 */
var orangesRotting = function(grid) {


    const dfs = (grid,row,col,visited={},time)=>{

        const ROW= grid.length;
        const COL = grid[0].length;

        const key = row+"#"+col;

        if (row < 0 || col < 0 || row > ROW - 1 || col > COL - 1) return;
        if(grid[row][col] === 0) return;
        if(time > (visited[key]?? Infinity) ) return;
        visited[key] = time;
        dfs(grid,row+1,col,visited,time+1)
        dfs(grid,row,col+1,visited,time+1)
        dfs(grid,row-1,col,visited,time+1)
        dfs(grid,row,col-1,visited,time+1)
    }

    const visited = {};
    let numOfOrange =0
    for(let i=0;i<grid.length;i++){
        for(let j=0;j<grid[0].length;j++){
            
            if(grid[i][j]==2) dfs(grid,i,j,visited,0)
            if(grid[i][j]!==0) numOfOrange++;
        }
    }

    const times = Object.values(visited)
    if(numOfOrange !== times.length) return -1

    return Math.max(0,...times)
    
};


function orangesRotting2(grid) {
    const R = grid.length, C = grid[0].length;
    const time = grid.map(row => row.map(() => Infinity));

    const dfs = (r, c, t) => {
        if (r < 0 || c < 0 || r >= R || c >= C) return;
        if (grid[r][c] === 0) return;      // empty cell
        if (t >= time[r][c]) return;       // a faster rot already reached it
        time[r][c] = t;                    // this is the new min
        dfs(r + 1, c, t + 1);
        dfs(r - 1, c, t + 1);
        dfs(r, c + 1, t + 1);
        dfs(r, c - 1, t + 1);
    };

    for (let r = 0; r < R; r++)
        for (let c = 0; c < C; c++)
            if (grid[r][c] === 2) dfs(r, c, 0);

    let ans = 0;
    for (let r = 0; r < R; r++)
        for (let c = 0; c < C; c++) {
            if (grid[r][c] === 0) continue;
            if (time[r][c] === Infinity) return -1;  // unreachable fresh orange
            ans = Math.max(ans, time[r][c]);
        }
    return ans;
}