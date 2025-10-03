function saveThePrisoner(n, m, s) {
   
    let result = (s + m - 1) % n;
    return result === 0 ? n : result;
}
