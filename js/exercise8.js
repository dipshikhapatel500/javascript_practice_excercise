function isValidEmailText(email){
    return email.includes('@') && email.endsWith('.com');
}
function checkEmail(){
    const email=prompt("enter ur email");
    if(email === null || email.trim() === ""){
        console.log("pls check valid mail");
        return;
    }
    if(isValidEmailText(email.trim())){
        console.log("looks valid");
    } else{
        console.log("pls check the mail")
    }
}