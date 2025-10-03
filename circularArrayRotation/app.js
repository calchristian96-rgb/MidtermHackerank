function circularArrayRotation(arr, k, queries) {
    
    k = k % arr.length; 
    const rotatedArray = arr.slice(-k).concat(arr.slice(0, -k));
    
   
    return queries.map(index => rotatedArray[index]);
}

