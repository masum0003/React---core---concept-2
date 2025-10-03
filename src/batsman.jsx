import { useState } from "react"


export default function Batsman(){

    const[runs,setRuns] =useState (0);
    const[sixes,setSixes]=useState(0);
    const[fours,setFours] =useState(0);


    const handleSingle = () =>{
        const newRuns = runs+1;
        setRuns(newRuns)
    }
    
    const handleDouble = () =>{
        const newRuns = runs+2;
        setRuns(newRuns)
    }
   
    const handleFour = () =>{
        const newRuns = runs+4;
        const newFours = fours+1;
        setFours(newFours)
        setRuns(newRuns)
    }
    
    const handleSix = () =>{
        const newRuns = runs+6;
        const newSixes = sixes+1;
        setSixes(newSixes)
        setRuns(newRuns)
    }
   
   
    return(
        
        <div className="container-player">
            <h1>Player Of Bangladesh</h1>
            <p>Six Count : {sixes}</p>
            <p>Four Count : {fours}</p>

              {runs >= 100 
                 ? <p>You reached 100!</p> 
                 : runs >= 50 
                     ? <p>You reached 50!</p> 
                  : null
            }



            {/* {
               runs >= 50 && <p>Your Score : 50</p>
            }
            {
               runs >= 100 && <p>Your Score : 100</p>
            } */}
            <h4>Runs : {runs}</h4>

            <div className="btn-container">
                 <button id="btn-1" onClick={handleSingle}>Single</button>

                 <button id="btn-2" onClick={handleDouble}>Double</button>
                 <button id="btn-3" onClick={handleFour}>Four</button>
                 <button id="btn-4" onClick={handleSix}>Six</button>
            </div>
           
        </div>
    )
}