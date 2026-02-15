let m = [
    [3, 8, 1],
    [6, 2, 9],
    [7, 3, 2]
];

let sum = 0;
let prod = 1;

for (let i = 0; i < 3; i++) {
    let max = m[i][0];
    let min = m[0][i];
    
    for (let j = 0; j < 3; j++) {
        if (m[i][j] > max) max = m[i][j];
        if (m[j][i] < min) min = m[j][i];
    }
    
    sum += max;
    prod *= min;
}

console.log(sum, prod);