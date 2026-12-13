function checkNumberSign(number){
    if (number>0){
        return "positive";
    }
    else if (number<0){
        return "negative";
    }
    else {
        return "Zero";
    }        
}
console.log(checkNumberSign(-5));
console.log(checkNumberSign(5));
console.log(checkNumberSign(0));
