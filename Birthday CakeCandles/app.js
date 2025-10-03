function BirthdayCakeCandles(candles) {
    let tallest = Math.max(...candles);
    let count = 0;

    for (const candle of candles) {
        if (candle === tallest) {
            count++;
        }  
    }
    return count;
}

