function swapValues(a, b){
    const z=a;
    a=b;
    b=z;
    return[a=b];
}
console.log(swapValues(3,2));