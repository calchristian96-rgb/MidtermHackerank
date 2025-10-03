function squares(a, b) {
    const lower = Math.ceil(Math.sqrt(a)); 
    const upper = Math.floor(Math.sqrt(b)); 
    return upper - lower + 1; 
}
