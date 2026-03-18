import express from 'express'
import cors from 'cors'
import { OpenAI } from 'openai'
import 'dotenv/config'

// Initalise express app
const app = express()

// provide port that is available
const PORT = process.env.PORT || 3005


// const apiKey = process.env.VITE_OPENAI_API_KEY
const groqApiKey = process.env.VITE_GROQ_API_KEY
const openai = new OpenAI({ 
  apiKey: groqApiKey,
  baseURL: "https://api.groq.com/openai/v1"
})

// add cors so server and frontend app can communicate
app.use(cors())
// to parse json in request body
app.use(express.json())

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})


// route to handle questions from frontend app
app.post('/eventai', async (req, res) => {
  try {
    const { question } = req.body
    // to do give some context to the model about the event and the user asking the question, so it can give a more relevant answer
    const response = await openai.responses.create({
    model: "openai/gpt-oss-20b",
    input: question,
    })

    res.json({ body: response.output_text, status: 'success' })
  } catch (error) {
    console.error('Error fetching AI response:', error)
    res.status(500).json({ body: 'Error fetching AI response', status: 'error' })
  }
})
