// Problem_2 //

function  onlyCharacter( str ) {
    if(typeof str !== 'string'){
        return "Invalid";
    }
          let upperCase = str.toUpperCase();
          let result = upperCase.replaceAll(/\s+/g,"");
          return result;
}

// const output = onlyCharacter("Serv er : : Do wn");
// console.log(output);