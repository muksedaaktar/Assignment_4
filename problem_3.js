// Problem_3//

function  bestTeam( player1, player2 ) {
    // console.log(player1, player2);
      if(typeof player1!== 'object' || typeof player2!== 'object' ){
         return "Invalid";
         }
         let team1ErrorPerormance = player1.foul + player1.cardY + player1.cardR ;
        //    console.log(team1ErrorPerormance);
         let team2ErrorPerormance = player2.foul + player2.cardY + player2.cardR ;
        //   console.log(team2ErrorPerormance);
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

const fareTeam = bestTeam({ name: "Germany", foul: 10, cardY: 1, cardR: 1 },"France");
// console.log(fareTeam);