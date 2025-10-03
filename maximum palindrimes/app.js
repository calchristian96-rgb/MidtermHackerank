function precomputeFactorials(n, mod) {
    const fact = Array(n + 1).fill(1);
    const invFact = Array(n + 1).fill(1);

    for (let i = 2; i <= n; i++) {
        fact[i] = (fact[i - 1] * i) % mod;
    }

    invFact[n] = modularInverse(fact[n], mod);
    for (let i = n - 1; i >= 1; i--) {
        invFact[i] = (invFact[i + 1] * (i + 1)) % mod;
    }

    return { fact, invFact };
}

function modularExponentiation(base, exp, mod) {
    let result = 1;
    while (exp > 0) {
        if (exp % 2 === 1) {
            result = (result * base) % mod;
        }
        base = (base * base) % mod;
        exp = Math.floor(exp / 2);
    }
    return result;
}

function modularInverse(a, mod) {
    return modularExponentiation(a, mod - 2, mod);
}


function maximumPalindromes(s, queries) {
    const n = s.length;
    const charCount = Array(26).fill(0);
    const prefixCount = Array.from({ length: n + 1 }, () => Array(26).fill(0));
    for (let i = 0; i < n; i++) {
        charCount[s.charCodeAt(i) - 97]++;
        for (let j = 0; j < 26; j++) {
            prefixCount[i + 1][j] = prefixCount[i][j];
        }
        prefixCount[i + 1][s.charCodeAt(i) - 97]++;
    }

    const { fact, invFact } = precomputeFactorials(n, MOD);

    const results = [];

    for (const [l, r] of queries) {
        const freq = Array(26).fill(0);
        let oddCount = 0;

   
        for (let i = 0; i < 26; i++) {
            freq[i] = prefixCount[r][i] - prefixCount[l - 1][i];
            if (freq[i] % 2 === 1) {
                oddCount++;
            }
        }

        const halfFactorial = freq.reduce((acc, count) => acc * invFact[Math.floor(count / 2)] % MOD, 1);
        const totalPairs = freq.reduce((acc, count) => acc + Math.floor(count / 2), 0);
        const result = (fact[totalPairs] * halfFactorial % MOD) * Math.max(1, oddCount) % MOD;

        results.push(result);
    }

    return results;
}

