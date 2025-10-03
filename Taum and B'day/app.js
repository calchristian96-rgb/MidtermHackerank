function taumBday(b, w, bc, wc, z) {
   
    const blackCost = Math.min(bc, wc + z);


    const whiteCost = Math.min(wc, bc + z);


    return BigInt(b) * BigInt(blackCost) + BigInt(w) * BigInt(whiteCost);
}