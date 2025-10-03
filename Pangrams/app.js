function pangrams(s) {
    s = s.toLowerCase();
    const alphabetSet = new Set();

    for (let char of s) {
       
        if (char >= 'a' && char <= 'z') {
            alphabetSet.add(char); 
        }
    }

   
    return alphabetSet.size === 26 ? "pangram" : "not pangram";
}
                            