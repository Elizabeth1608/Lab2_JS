let arr = [1, -2, 3, -4, 5, -6];

for (let i in arr) {
    if (i % 2 == 1 && arr[i] > 0) arr[i] *= 3;
    if (i % 2 == 0 && arr[i] < 0) arr[i] /= 5;
}

console.log(arr);