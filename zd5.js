function calculateU(x, y, z) {
    let maxXY = Math.max(x, y);
    let maxSumXZ = Math.max(x + y, z);
    let maxHalfXZ = Math.max(0.5, x + z);
    
    let u = (maxXY + maxSumXZ) / (Math.pow(maxHalfXZ, 2));
    
    return u;
}

console.log(calculateU(1, 2, 3));
console.log(calculateU(0.2, 0.7, 0.1));