function swapValues(a, b){
    const z=a;
    a=b;
    b=z;
    return [a,b];
}
function swapex(){
    const result=swapValues(3,2);
    console.log(`first value=${result[0]}; second value=${result[1]}`);
}