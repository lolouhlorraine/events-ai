import express from 'express'
import cors from 'cors'
import 'dotenv/config'

export interface TechEvent {
  id: number
  name: string
  category: 'conference' | 'meetup' | 'workshop' | 'hackathon'
  startDate: string
  location: string
  url: string
}

const events: TechEvent[] = [
  {
    id: 1,
    name: 'React Summit',
    category: 'conference',
    startDate: '2026-06-12',
    location: 'Amsterdam, NL',
    url: 'https://reactsummit.com',
  },
  {
    id: 2,
    name: 'Node.js London Meetup',
    category: 'meetup',
    startDate: '2026-03-04',
    location: 'London, UK',
    url: 'https://meetup.com/nodejs-london',
  },
]

// Initialise express app
const app = express()

// provide port that is available
const PORT = process.env.PORT ?? 3005

// add cors so server and frontend app can communicate
app.use(cors())
// to parse json in request body
app.use(express.json())

app.get('/api/events', (_req, res) => {
  res.json(events)
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
