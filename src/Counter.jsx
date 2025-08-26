import { useState } from "react"

export default function Counter (){

    const [count, setCount] = useState(0)
    
    const addHandling = () => {
        const add = count + 1
        setCount(add)
    }

    const minusHandling = () => {
        const minus = count -1
        setCount(minus)
    }
    
    return (
        <div>
            <h3> Count : {count}</h3>
            <button onClick={addHandling} >Like</button>
            <button onClick={minusHandling} >Desike</button>

        </div>
    )
}