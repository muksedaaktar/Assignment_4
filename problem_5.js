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
    
 const finalResult = resultReport([39,40]);
 console.log(finalResult);


    