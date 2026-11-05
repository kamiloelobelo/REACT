import { useState } from 'react'
import './App.css'
import ColorPicker from './prostokat'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <ColorPicker />
    </div>
  )
}

export default App
