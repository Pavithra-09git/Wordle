import React from 'react'

const  Cell=({letters,status}) =>{
const className=status?`cell ${status}`:"cell"
return <span className={className}>{letters}</span>
}

export default Cell

// import React from 'react'


// const Cell =({letters,status}) =>{
// const className=status? `cell ${status}`:"cell"
//   return <span className={className}>{letters}</span>
// }

// export default Cell



