import React from 'react'
import { sample } from '../../utils';
import { WORDS } from '../../data';
import GuessInput from '../GuessInput/GuessInput';
import react from 'react';
import GuessResult from '../GuessResults/GuessResult';
import GameOverBanner from '../GameOverBanner/GameOverBanner';


const answer=sample(WORDS);
console.info({answer})

function Game() {

  const [gameStatus,setGameStatus]=react.useState("running")

  const [guessess,setGuesses]=react.useState([
    // {
    //   id:"6782hx",
    //   value:"Donut"
    // },
    // {
    //   id:"74uehg",
    //   value:"Cakes"
    // },{
    //   id:"kjhsd",
    //   value:"Water"
    // }
  ])
  function handleSubmitGuess(tentativeGuess){
    const nextGuess={
      id:`${tentativeGuess}-${Math.random}`,
      value:tentativeGuess,
    }
    let nextGuessArray=[...guessess,nextGuess]
    setGuesses(nextGuessArray)
    // if(guesses.length>5)
    if(tentativeGuess===answer){
      setGameStatus("won")
    }else if(nextGuessArray.length>=6){
      setGameStatus("lost")
    }
  }

  return (
   <>
   {gameStatus}
   <GuessResult guessess={guessess} answer={answer}/>
   <GuessInput gameStatus={gameStatus} handleSubmitGuess={handleSubmitGuess}/>
   {
    gameStatus!=="running" &&    <GameOverBanner gameStatus={gameStatus} answer={answer} guessessLength={guessess.length}/>
   }


   </>
  )
}

export default Game


// import React from 'react'
// import GuessInput from '../GuessInput/GuessInput'
// import { sample } from '../../utils';
// import { WORDS } from '../../data';
//  import GuessResult from '../GuessResults/GuessResult';

// const answer=sample(WORDS);
// console.info({answer})

// function Game() {
//   const [guessess,setGuessess]=React.useState("")

//    function handleSubmitGuess(tentativeGuess){
//   const nextGuess={
//     id:`${tentativeGuess}-${Math.random}`,
//     value:tentativeGuess,
//   }
//   let newGuess=[...guessess,nextGuess]
//   setGuessess(newGuess)


//    }
//   return (
//     <>
//      <GuessResult guessess={guessess} answer={answer}/>
//     <GuessInput handleSubmitGuess={handleSubmitGuess}/>
   
//     </>
//   )
// }

// export default Game

