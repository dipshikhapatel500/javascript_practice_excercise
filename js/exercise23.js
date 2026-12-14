function calculateBMI(weightkg,heightM){
    return weightkg/(heightM*heightM);
}

function runBMI(){
    const weight=Number(prompt("enter weight in kg"));
    const height=Number(prompt("enter your height in meter"));

    if(Number.isNaN(weight) || Number.isNaN(height) || weight <=0 || height <=0){
        console.log("pls enter valid posivite no");
        return;
    }
    const bmi=calculateBMI(weight,height);
    console.log("BMI=",bmi.toFixed(2));
}