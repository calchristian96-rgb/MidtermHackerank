function migratoryBirds(arr) {
    const birdCounts = new Array(6).fill(0); 

    
    for (let bird of arr) {
        birdCounts[bird]++;
    }

    
    let maxCount = 0;
    let birdId = 0;
    for (let i = 1; i < birdCounts.length; i++) {
        if (birdCounts[i] > maxCount || (birdCounts[i] === maxCount && i < birdId)) {
            maxCount = birdCounts[i];
            birdId = i;
        }
    }

    return birdId;
}

const birdSightings = [1, 1, 2, 2, 3, 3, 3, 4, 4, 5];
console.log(migratoryBirds(birdSightings));
