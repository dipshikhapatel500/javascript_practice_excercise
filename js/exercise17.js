function isNumber(value){
    if(value==null || value.trim()==""){
        return false;
    }
    const number=Number(value);
    return !Number.isNaN(number);
}
const input=prompt("enter a no");
if (isNumber(input)){
    console.log(`${Number(input)} is a valid number`)
} else{
    console.log("pls enter a valid no")
}