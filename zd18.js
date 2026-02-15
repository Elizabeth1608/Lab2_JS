let arr = [9, 7, 5, 3, 1];
let ok = true;

for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] < arr[i + 1]) {
        console.log(i + 1);
        ok = false;
        break;
    }
}

if (ok) {
    let rev = [];
    for (let i = arr.length - 1; i >= 0; i--) {
        rev.push(arr[i]);
    }
    console.log(rev);
}