function getRemainder(a, b){
    if (b===0){
        return "can't divide by zero"
    };
    return a/b;
}
console.log(getRemainder(10,3));
