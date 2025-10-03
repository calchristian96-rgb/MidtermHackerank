function marsExploration(s) {
    const sos = "SOS"; 
    let alteredCount = 0;


    for (let i = 0; i < s.length; i++) {
        if (s[i] !== sos[i % 3]) { 
            alteredCount++;
        }
    }

    return alteredCount;
}