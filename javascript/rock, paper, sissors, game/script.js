//this function was created for my rock paper scissors gamethe function makes it come to life //
 let score = 
  JSON.parse(localStorage.getItem('score')) || {
        wins:0,
        loses:0,
        tie:0
    };
  

    UpdateScoreElement ();

function playGame(playerMove){
    const computerMove =pickComputerMove();

    let result =('');
    if (playerMove === 'rock') {
 if (computerMove === 'rock') {
            result = 'tie';
        }else if (computerMove === 'paper') {
            result = 'you lose';
        } else if (computerMove === 'scissors') {
            result = 'you win';
        };

    
      

       
    } if (playerMove === 'paper'){

        if (computerMove === 'rock') {
            result = 'you win';    
        }else if (computerMove === 'paper') {
            result = 'you tie';
        } else if (computerMove === 'scissors') {
            result = 'you lose';
        };
    
    }


    
    
     if (playerMove === 'scissors') {

        if (computerMove === 'rock') {
            result = 'you lose';
        }else if (computerMove === 'paper') {
            result = 'you win';
        } else if (computerMove === 'scissors') {
            result = 'tie';
        };
     }

        if(result='you win'){
        score.wins +=1
      }

      else if(result='you lose'){
        score.loses +=1
      }

      else if (result='tie'){
        score.tie +=1
      }
       
       localStorage.setItem('score', JSON.stringify(score));

        document.querySelector('.js-result').innerHTML = result;
        document.querySelector('.js-move').innerHTML = `You 
        <img src="./image-folder/${playerMove}-emoji.png.png" class="move-icon">
         <img src="./image-folder/${computerMove}-emoji.png.png" class="move-icon">
         computer  `;

        //  alert (`You picked ${playerMove}. Computer picked ${computerMove}. ${result}.
            //   wins: ${score.wins}, loses: ${score.loses}, tie: ${score.tie}`)
         
}

 function UpdateScoreElement (){
        document.querySelector (".js-score").innerHTML = ` wins: ${score.wins}, loses: ${score.loses}, tie: ${score.tie}`
       
    }



    let computerMove ='';
function pickComputerMove(){
    const randomNumber = Math.random();
        let result = '';
        if (randomNumber >= 0 && randomNumber < 1/3) {
            computerMove = 'rock';
        }else if (randomNumber >= 1/3 && randomNumber < 2/3) {
            computerMove = 'paper';
        } else if (randomNumber >= 2/3 && randomNumber < 1) {
            computerMove = 'scissors';
        };

        return computerMove;
}