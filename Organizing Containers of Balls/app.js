function organizingContainers(container) {
    const n = container.length;
    const containerSums = container.map(row => row.reduce((a, b) => a + b, 0));
    const typeSums = Array(n).fill(0);
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            typeSums[j] += container[i][j];
        }
    }
    containerSums.sort((a, b) => a - b);
    typeSums.sort((a, b) => a - b);

    for (let i = 0; i < n; i++) {
        if (containerSums[i] !== typeSums[i]) {
            return "Impossible";
        }
    }
    return "Possible";
}

