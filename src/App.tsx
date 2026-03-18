import { useState } from 'react'
import './App.css'

function App() {
  const [userQuery, setUserQuery] = useState('')
  const [aiResponse, setAiResponse] = useState('')

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => setUserQuery(e.target.value)

  const handleSubmit = async () => {
    try {
      const response = await fetch('http://localhost:3005/eventai', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question: userQuery }),
      })
      const data = await response.json()
      setAiResponse(data.body)
    } catch (error) {
      console.error('Error fetching AI response:', error)
    }
  }

  return (
    <div className="container">
      <div>
        <input type="text" value={userQuery} onChange={onChange} />
      </div>
      <div>
        <button onClick={handleSubmit}>Click me for answers!</button>
      </div>
      <div>
        <p>Chatbot: {aiResponse}</p>
      </div>
    </div>
  )
}

export default App
