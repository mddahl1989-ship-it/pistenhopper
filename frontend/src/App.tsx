import { useEffect, useState } from 'react'

function App() {
  const [message, setMessage] = useState ('')

  useEffect(() => {
    fetch('/api/hello')
    .then((responce) => responce.json())
    .then((data) => setMessage(data.message))
  }, [])

  return(
    <main>
      <h1>Pistenhopper</h1>
      <p>{message}</p>
    </main>
  )
}

export default App