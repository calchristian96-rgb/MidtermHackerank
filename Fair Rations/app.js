function fairRations(B) {
    let loaves = 0;

    for (let i = 0; i < B.length; i++) {
        if (B[i] % 2 !== 0) {
            if (i === B.length - 1) {
                return "NO"; 
            }
            B[i]++;
            B[i + 1]++;
            loaves += 2; 
        }
    }

    return loaves;
}
