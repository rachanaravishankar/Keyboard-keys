
import React, {useState} from 'react'
import './App.css'
import image from './assets/pets.jpeg'
function App2() {
    const [count,setCount] = useState(0)
    function clickHandler()
    {
      setCount(count+1)
    }
    function reset()
    {
        setCount(0)
    }

    return(
        <>
        <div id="clickme">
            <h1>Click {count} times</h1>
            <button id="ck" onClick={clickHandler}>Click here</button>
            <button id='re' onClick={reset}>Reset</button>
        </div>
        </>
    )
}
export default App2