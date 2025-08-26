import { useState } from "react"

export default function Team () {

    const [teamCount, setCount]= useState(11)

    // if (teamCount > 11){
    //     alert("Not allowed more than 11")
    //     teamCount = 11
    // } else if (teamCount < 0){
    //     alert("No More Player left")
    //     teamCount = 0
    // }

    const addHandling = () => {
        const addPlayer = teamCount +1
        setCount(addPlayer)
    }

    const minHandling = () => {
        setCount(teamCount - 1)
    }
    const style ={
        border: "1px solid purple"
    }
    return (
        <div style={style}>
            <h5>Player : {teamCount}</h5>
            <button onClick={addHandling}>Add</button>
            <button onClick={minHandling}>Remove</button>
        </div>
    )
}