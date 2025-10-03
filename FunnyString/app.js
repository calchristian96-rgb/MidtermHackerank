function funnyString(s) {
    const n = s.length;

    for (let i = 1; i < n; i++) {
       
        const originalDiff = Math.abs(s.charCodeAt(i) - s.charCodeAt(i - 1));
        const reverseDiff = Math.abs(s.charCodeAt(n - i) - s.charCodeAt(n - i - 1));
        if (originalDiff !== reverseDiff) {
            return "Not Funny";
        }
    }
    return "Funny";
}