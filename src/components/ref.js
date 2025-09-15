import React from 'react'

function ref() {
    const h1ref=React.useRef()
    const btnref=React.useRef()
  return (
    <div>
      <h1 ref={h1ref}> Hello ref</h1>
      <button ref={btnref} onClick={()=>(
       ( h1ref.current.style.background='red'),
       (h1ref.current.style.border='2px solid yellow')
       (btnref.current.style.background='lightBlue')
      ) }>Click</button>
    </div>
  )
}

export default ref
