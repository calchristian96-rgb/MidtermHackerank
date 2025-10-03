function absolutePermutation(n, k) {
    if (k === 0) {
        return Array.from({ length: n }, (_, i) => i + 1);
    }
    if (n % (2 * k) !== 0) {
        return [-1];
    }

    const result = [];
    let add = true;

    for (let i = 1; i <= n; i++) {
        result.push(add ? i + k : i - k);
        if (i % k === 0) {
            add = !add;
        }
    }

    return result;
}

