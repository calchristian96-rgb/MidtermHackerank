function cavityMap(grid) {
    const n = grid.length;
    const result = grid.map(row => row.split(''));

    for (let i = 1; i < n - 1; i++) {
        for (let j = 1; j < n - 1; j++) {
            const current = grid[i][j];
            if (
                current > grid[i - 1][j] && 
                current > grid[i + 1][j] && 
                current > grid[i][j - 1] && 
                current > grid[i][j + 1]    
            ) {
                result[i][j] = 'X'; 
            }
        }
    }

    return result.map(row => row.join('')); 
}
