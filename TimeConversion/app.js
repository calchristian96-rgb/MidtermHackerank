function TimeConversion(s) {
    let time = s.slice(-2); 
    let hours = parseInt(s.slice(0, 2));
    let rest = s.slparseIntice(2, 8);  
    if (time === 'AM') {
        if (hours === 12) {
            hours = 0; 
        }   
    } else {
        if (hours !== 12) {
            hours += 12; 
        }   
    }
    let hoursStr = hours < 10 ? '0' + hours : '' + hours;
    return hoursStr + rest;
}