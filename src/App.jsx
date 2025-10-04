import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
 
import Counter from './counter'
import Batsman from './batsman'
import Bowler from './bowler'

function App() {

  

      const handleClick4 = () =>{alert("Bangla Vai 4")}

      const handleClickAdd5 = (number)=>{
      const newNumber = number+ 10;
                alert(newNumber) }
      
     const handleClick1 =() =>{alert("Bangla  Vai 1")}

  
  return (
    <>
           <h1>Vite + React</h1>
            <Bowler></Bowler>
           <Batsman></Batsman>

          <Counter></Counter>


      <div>
       
        <button onClick={handleClick1}>Click me 1</button>
        <button onClick={() => alert("বাংলা ভাই")}>Click 2</button>
        <button onClick={function handleClick2() { alert("বাংলা ভাই ৩") }}>Click me 3</button>

        <button onClick={handleClick4}>Click me 4</button>
        <button onClick={() => handleClickAdd5(5)}>Click Me 5</button>
      </div>
    </>
  )
}

export default App