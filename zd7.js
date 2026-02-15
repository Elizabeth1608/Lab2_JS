function seq(n, sum = 0) {
    if (n === 1) {
        return 1;
    }
    if (n === 2) {
        return Math.sin(1);
    }
    
    let prevSum = 1 + Math.sin(1); 
    for (let i = 3; i < n; i++) {
        prevSum += Math.sin(prevSum);
    }
    return Math.sin(prevSum);
}

function sequence(n) {
    if (n == 1) return 1;
    let sum = 0;
    for (let i = 1; i < n; i++) {
        sum += sequence(i);
    }
    return Math.sin(sum);
}

console.log(sequence(1)); 
console.log(sequence(2)); 
console.log(sequence(3)); 