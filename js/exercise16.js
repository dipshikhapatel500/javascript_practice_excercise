function add(a, b){
    return a+b;
} 
function subtract(a, b){
    return a-b;
}
function multiply(a, b){
    return a*b;
}
function divide(a, b){
    if (b==0);{
        return "cant divide";
}
        return a/b;
}
function calculator() {
    const n1=Number(prompt("enter ur 1st no"));
    const n2=Number(prompt("enter ur 2nd no"));

    console.log(add(n1,n2));
    console.log(subtract(n1,n2));
    console.log(multiply(n1,n2));
    console.log(divide(n1,n2));
}