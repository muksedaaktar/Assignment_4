// Problem_1//

function totalFine( fare ) {
    
    if(typeof fare !== "number" || fare <= 0){
        return "Invalid";
    }
     let serviceCharge = fare*(20/100);
     let extraCharge = 30;
     let fine = fare + serviceCharge + extraCharge;
     return fine;      
}
// const charge = totalFine(552);
// console.log(charge);

