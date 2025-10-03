function alternate(s) {
    const uniqueChars = [...new Set(s)];
    let maxLength = 0;

 
    for (let i = 0; i < uniqueChars.length; i++) {
        for (let j = i + 1; j < uniqueChars.length; j++) {
            const char1 = uniqueChars[i];
            const char2 = uniqueChars[j];

            
            const filtered = [...s].filter(c => c === char1 || c === char2);

            
            if (isAlternating(filtered)) {
                maxLength = Math.max(maxLength, filtered.length);
            }
        }
    }

    return maxLength;
}


function isAlternating(arr) {
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] === arr[i - 1]) {
            return false; 
        }
    }
    return true;
}