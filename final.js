// Problem_1//

function totalFine( fare ) {
    
    if(typeof fare !== "number" || fare <= 0){
        return "Invalid";
    }
     let serviceCharge = fare*(20/100);
    
     let fine = fare + serviceCharge +30;
     return fine;      
}



// Problem_2 //

function  onlyCharacter( str ) {
    if(typeof str !== 'string'){
        return "Invalid";
    }
          let upperCase = str.toUpperCase();
          let result = upperCase.replaceAll(/\s+/g,"");
          return result;
}




// Problem_3//

function  bestTeam( player1, player2 ) {
    
      if(typeof player1!== 'object' || typeof player2!== 'object' ){
         return "Invalid";
         }
         let team1ErrorPerormance = player1.foul + player1.cardY + player1.cardR ;
        
         let team2ErrorPerormance = player2.foul + player2.cardY + player2.cardR ;
        
        if(team1ErrorPerormance < team2ErrorPerormance){
            return player1.name
        }
        else if(team2ErrorPerormance < team1ErrorPerormance){
            return player2.name
        }
        else{
            return "Tie"
        }

}





// Problem_4//

function  isSame(arr1 , arr2 ) {
        
        if( !Array.isArray(arr1) || !Array.isArray(arr2)){
            return "Invalid";
        }
        
        if(arr1.length !== arr2.length){
            return false;
        }
         for (let i = 0; i < arr1.length; i++) {
        if (arr1[i] !== arr2[i]) {
            return false;
        }
    }

    return true;
            
        }
    


// Problem_5//
function  resultReport( marks ) {
        
        if(!Array.isArray(marks)){
            return "Invalid";
        }
        if (!Array.isArray(marks) || marks.length === 0) {
    return {
      finalScore: 0,
      pass: 0,
      fail: 0
    };
  }
        let passed = 0;
        let failed = 0;
        let sum = 0;
        for(const mark of marks){
            
             sum = sum + mark;
            
            if(mark >= 40){
                passed++;
            }
            else{
                failed++
            }
            
        }
        let size = marks.length;
        
            let average = sum/size;
            let finalScore = Math.round(average)
           
            
            return {
                finalScore:finalScore,
                pass:passed,
                fail:failed

            }
            
    }
    



    