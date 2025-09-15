import React from 'react'
import { range } from '../../utils'
import { NUM_OF_GUESSES_ALLOWED} from '../../constants'
import { range } from '../../utils'
import Guess from '../Guess/Guess'

function GuessResult({guessess,answer}) {
  return (
    <div>
    {range( NUM_OF_GUESSES_ALLOWED).map((num)=>(
      // guesses.map
        <Guess
        key={num}
        guess={guessess[num]?guessess[num].value:undefined}
        answer={answer} />
    ))}
    </div>
  )
}

export default GuessResult

// import React from 'react'
// import { NUM_OF_GUESSES_ALLOWED } from '../../constants'
// import { range } from '../../utils'
// import Guess from '../Guess/Guess'


// function GuessResult ({guessess,answer}){
//   return (
// <>
// {range(NUM_OF_GUESSES_ALLOWED).map(num => (
//     <Guess 
//     key={num}
//     guess={ guessess[num ] ? guessess[num].value : undefined}
//     answer={answer}/>
// ))
// }

//     </>
//   )
// }

// export default GuessResult

