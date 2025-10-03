function caesarCipher(s, k) {
   
    k = k % 26;

   
    let result = '';

   
    for (let char of s) {
        
        if (char >= 'A' && char <= 'Z') {
      
            let newChar = String.fromCharCode(((char.charCodeAt(0) - 65 + k) % 26) + 65);
            result += newChar;
        }
       
        else if (char >= 'a' && char <= 'z') {
            
            let newChar = String.fromCharCode(((char.charCodeAt(0) - 97 + k) % 26) + 97);
            result += newChar;
        }

        else {
            result += char;
        }
    }

    return result;
}

