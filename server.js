import express from 'express'
import cors from 'cors'
import 'dotenv/config'

// Initalise express app
const app = express()

// provide port that is available
const PORT = process.env.PORT || 3005

// add cors so server and frontend app can communicate
app.use(cors())
// to parse json in request body
app.use(express.json())

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
