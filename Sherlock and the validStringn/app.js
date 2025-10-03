function isValid(s) {
    const freq = {};
    for (const char of s) {
        freq[char] = (freq[char] || 0) + 1;
    }
    const freqValues = Object.values(freq);
    const freqMap = {};
    for (const f of freqValues) {
        freqMap[f] = (freqMap[f] || 0) + 1;
    }
    
    const keys = Object.keys(freqMap).map(Number);
    if (keys.length === 1) return "YES";

    if (keys.length === 2) {
        const [f1, f2] = keys;
        if ((freqMap[f1] === 1 && (f1 - 1 === f2 || f1 - 1 === 0)) || 
            (freqMap[f2] === 1 && (f2 - 1 === f1 || f2 - 1 === 0))) {
            return "YES";
        }
    }
    
    return "NO";
}
