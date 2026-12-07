import { useState } from 'react'
import './App.css'
import Button from './btn'

function App() {
  const [count, setCount] = useState(0)
  const handleBtnClick = () => setCount((count) => count + 1)

  return (
    <>
      <section id="center">
        <Button/>
        <Button/>

      </section>
    </>
  )
}

export default App
