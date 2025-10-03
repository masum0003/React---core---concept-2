import { useState } from "react"

export default function Counter(){

 const[count, setCount] =useState(0);
    const handleAdd =()=>{
        // console.log("mamar beda ay khali")
        const newCount = count+1;
        setCount(newCount)
    }
    return(
        <div className="counter-style">
            <h1>Count NO :{count}</h1>
            <button onClick={handleAdd} id="btn-c">Add count</button>
        </div>
    )
}