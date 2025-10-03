function strangeCounter(t) {
    let cycleStart = 3; 
    while (t > cycleStart) {
        t -= cycleStart;
        cycleStart *= 2; 
    }


    return cycleStart - t + 1;
}
