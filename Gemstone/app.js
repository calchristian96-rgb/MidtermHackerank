function gemstones(arr) {
    let commonMinerals = new Set(arr[0]);
    for (let i = 1; i < arr.length; i++) {
    
        let currentMinerals = new Set(arr[i]);
        commonMinerals = new Set([...commonMinerals].filter(mineral => currentMinerals.has(mineral)));
    }
    return commonMinerals.size;
}
