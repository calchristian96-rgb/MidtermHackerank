function pickingNumbers(a) {
    let freq = {}; 
    let max = 0;

    a.forEach(n => {
        freq[n] = (freq[n] || 0) + 1;
    });

    Object.keys(freq).forEach(key => {
        const num = parseInt(key);
        const count = freq[num] + (freq[num + 1] || 0);
        if (count > max) max = count;
    });

    return max;
}


