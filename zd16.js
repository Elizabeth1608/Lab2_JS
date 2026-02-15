let arr1 = [1, 2, 5, 4, 6];
let arr2 = [8, 2, 5, 9, 5];

let all = arr1.concat(arr2).sort((a, b) => a - b);
let median = (all[4] + all[5]) / 2;

console.log(median);