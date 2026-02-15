function perimeter(x1, y1, x2, y2, x3, y3) {
    
    let a = Math.sqrt((x2 - x1)**2 + (y2 - y1)**2);
    let b = Math.sqrt((x3 - x2)**2 + (y3 - y2)**2);
    let c = Math.sqrt((x1 - x3)**2 + (y1 - y3)**2);
    return a + b + c;
}
console.log(perimeter(0, 0, 3, 0, 0, 4)); 