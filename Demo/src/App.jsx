import React, { useState } from 'react'
import './myproject.css'

const Click = () => {

  const [disp, setDisp] = useState("")

  let alpha = [
    'a','b','c','d','e','f','g','h','i','j','k','l','m',
    'n','o','p','q','r','s','t','u','v','w','x','y','z',
    'Space','Backspace','Enter'
  ]

  function keys(ele) {
    const value = ele.target.innerText

    setDisp((prev) => {
      if (value === "Backspace") {
        return prev.slice(0, -1)
      } 
      else if (value === "Space") {
        return prev + " "
      } 
      else if (value === "Enter") {
        return prev + "\n"
      } 
      else {
        return prev + value
      }
    })
  }

  return(
    <div id="whole">

      {/* Monitor */}
      <textarea
        id="monitor"
        value={disp}
        readOnly
        placeholder="Welcome"
      />

      {/* Keyboard */}
      <div id='keyboard'>
        {
          alpha.map((e, index) => {
            return (
              <button key={index} onClick={keys}>
                {e}
              </button>
            )
          })
        }
      </div>

    </div>
  )
}

export default Click