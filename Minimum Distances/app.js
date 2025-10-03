function minimumDistances(a) {
    let minDistance = Infinity; 
    const indexMap = new Map(); 
    for (let i = 0; i < a.length; i++) {
        if (indexMap.has(a[i])) {
            
            const distance = i - indexMap.get(a[i]);
            minDistance = Math.min(minDistance, distance);
        }
        indexMap.set(a[i], i);
    }
    return minDistance === Infinity ? -1 : minDistance;
}