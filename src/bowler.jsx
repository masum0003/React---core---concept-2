import { useState } from "react"

export default function Bowler(){
    const [Wicket,setWicket] = useState(0);

    // Over & Economy
    const[balls,setBalls] =useState(0)

    const[runs,setRuns] =useState (0);
    const [Four,setFours] = useState(0);
    const [Six,setSix] = useState(0);
    

    //Wicket take  
    const handleWicket =()=>{
        const newWicket = Wicket+1;
        setWicket(newWicket)
        setBalls(prev => prev + 1);
    }
    // Dot Balls 
    const handleDot = () =>{
        const newRuns = runs+0;
        setRuns(newRuns)
         setBalls(prev => prev + 1);
    }
    // Single Runs
    const handleSingle = ()=>{
        const newRuns = runs+1;
        setRuns(newRuns)
        setBalls(prev => prev + 1);
    }
    
    // Double Runs
    const handleDouble = () =>{
        const newRuns = runs + 2 ;
        setRuns(newRuns)
        setBalls(prev => prev + 1);
    }
    // Fours Runs
    const handleFour = () =>{
        const newRuns = runs + 4 ;
        setRuns(newRuns)

        const nerCount = Four+1;
        setFours(nerCount)

        setBalls(prev => prev + 1);
    }

    // Fours Six
    const handleSix = () =>{
        const newRuns = runs + 6 ;
        setRuns(newRuns)
        const newCount = Six+1;
        setSix(newCount)
        setBalls(prev => prev + 1);
    }
    // Handle Reset
    const handleReset = () =>{
        setWicket(0);
        setRuns(0);
        setFours(0);
        setSix(0);
        setBalls(0)
    }

    // Over er Hisab:

    const overs = Math.floor(balls/6);
    const ballsRemaining = balls % 6;

    // Economic Calculate 
    const economy = balls > 0 ? (runs /(balls/6)).toFixed(2):0;
    

    return(
        <div className="container-bowler">
            <h1>Player Of Bangladesh</h1>
            <h3>Bowler Wicket Tracker</h3>
            <p>Show take Wicket :{Wicket}</p>

            <p>Six Count : {Six}</p>
            <p>Four Count : {Four}</p>

            <p>Given Runs :{runs} </p>
            <p>Overs : {overs}.{ballsRemaining}</p>
            <p>Economy Rate : {economy}</p>

           
            <button onClick={handleWicket}> Take Wicket</button>

             <button onClick={handleDot}>Dot Bal </button>
            <button onClick={handleSingle}> Single</button>
            <button onClick={handleDouble}> Double</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
            <button  onClick={handleReset}>Reset</button>
        </div>
    )
}