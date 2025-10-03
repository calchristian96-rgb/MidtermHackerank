
function flatlandSpaceStations(n, c) {

c.sort((a,b) => a - b) 
let maxDist = 0
let lastCity = 0

const firstCityDist = c[0]
maxDist = Math.max(firstCityDist, maxDist)


for (const city of c) { 
const midCityDist = Math.floor((city - lastCity) / 2)
maxDist = Math.max(midCityDist, maxDist)
lastCity = city
    }
    
    
    const lastCityDist = n - lastCity - 1
    maxDist = Math.max(lastCityDist, maxDist)
    return maxDist
}

