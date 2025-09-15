import { useState } from "react"

export default function Batsman(){
    const [runs, setRuns] = useState(0)

    const [sixs, setSixs] = useState(0)

    const countSixs = () =>{
        const total = sixs + 1;
        setSixs(total);
    }


    const handleSingles = () => {
        const total = runs + 1;
        setRuns(total);
    }

    const handleDoubles = () =>{
        const total = runs + 2;
        setRuns(total);
    }
    const handleTriples = () =>{
        const total = runs + 3;
        setRuns(total);
    }
    const handleFours = () =>{
        const total = runs + 4;
        setRuns(total);
    }
    const handleSixs = () =>{
        const total = runs + 6;
        const tatalSix = sixs + 1;
        countSixs(tatalSix);
        setRuns(total);
    }

    return(
        <div>
            <h2>player: Bangla Batsman</h2>
            {
                runs>50 && alert("your score: 50")
            }
            <h2>score: {runs} </h2>
            <h5>sixs: {sixs}</h5>
            <button onClick={handleSingles}>singles</button>
            <button onClick={handleDoubles}>doubles</button>
            <button onClick={handleTriples}>triples</button>
            <button onClick={handleFours}>four</button>
            <button onClick={handleSixs}>six</button>
        </div>
    )
}