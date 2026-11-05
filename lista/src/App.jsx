import { useState } from 'react'
import './App.css'
import NumberList from './lista'

function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
    <NumberList />
   </div>
  )
}

export default App
