function chocolateFeast(totalMoney, chocolateCost, wrappersForFree) {
   
    let chocolatesEaten = Math.floor(totalMoney / chocolateCost);
    let wrappers = chocolatesEaten;


    while (wrappers >= wrappersForFree) {
        let freeChocolates = Math.floor(wrappers / wrappersForFree);
        chocolatesEaten += freeChocolates;
        
        wrappers = freeChocolates + (wrappers % wrappersForFree);
    }

    return chocolatesEaten;
}



