require('dotenv').config()
const express = require('express')
const app = express()

app.get('/', (req, res) => {
  res.send('Backend running is a')
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

const { Pool } = require('pg')

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
})
