import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './counter'
import Team from './Team'
import User from './Users'
import Friends from './Friends'
function App() {
  const [count, setCount] = useState(0)

  function event1() {
    alert("Event Clicked")
  }

  const event2 = () => {
      alert('Event 2 Arrow')
  }

  function sumEvent(num){
      const sum = num +2
      alert(sum)
  }

  return (
    <>
      <h3>React Core Concept Part 2</h3>  

      <Friends></Friends>
      {/* <User></User>


      <Team></Team>

      

      <Counter></Counter>
      <button onClick={event1}>Event 1</button>
      <button onClick={event2}>Arrow Event 2</button>
      <button onClick={()=>{alert('Button 3')}}>Event 3</button>
      <button onClick={() => sumEvent(3) }>Add to 3</button> */}
    </>
  )
}

export default App
