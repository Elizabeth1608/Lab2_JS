let a = [4, 7, 2, 9, 5];
console.log(a);

let i1 = a.indexOf(Math.max(...a));
let i2 = a.indexOf(Math.min(...a));

let x = a[i1];
a[i1] = a[i2];
a[i2] = x;

console.log(a);