import { useEffect, useState } from "react"

function App() {
  const [count, setCount] = useState(0)
  const [nivel, setNivel] = useState('')

  useEffect(() => {
    if (count > 20)
      setNivel('Avanzado')
    if (count <= 20)
      setNivel('Medio')
    if (count <= 10)
      setNivel('Básico')
  }, [count])

  const handleAddCounter = () => {
    setCount(count + 1)
  }

  const handleResetCounter = () => {
    setCount(10)
  }

  const handleSubCounter = () => {
    // setCount((prev) => { return prev - 1})
    setCount(prev => prev <= 0 ? 0 : prev - 1)
  }

  return (
    <div>
      <h1>Contador: {count}</h1>

      <div style={{ margin: 'auto', width: '120px', display: 'flex', justifyContent: 'space-between' }}>
        <button onClick={handleAddCounter}>+1</button>
        <button onClick={handleResetCounter}>reset</button>
        <button onClick={handleSubCounter}>-1</button>
      </div>

      <span>Nivel: {nivel}</span>
    </div >
  )
}

export default App
