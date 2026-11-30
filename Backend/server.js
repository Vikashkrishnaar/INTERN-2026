require("dotenv").config()

const express = require("express")
const mongoose = require("mongoose")

const app = express()

app.use(express.json())

app.get("/api", (_request, response) => {
  response.json({ status: "ok", service: "winter-intern-api" })
})

async function startServer() {
  const mongoUri = process.env.MONGO_URI

  if (mongoUri) {
    await mongoose.connect(mongoUri)
    console.log("MongoDB connected successfully")
  } else {
    console.warn("MONGO_URI is not set; starting without a database connection")
  }

  const port = Number(process.env.PORT) || 3000
  app.listen(port, () => {
    console.log(`Server running on port ${port}`)
  })
}

if (require.main === module) {
  startServer().catch((error) => {
    console.error("Server startup failed:", error)
    process.exitCode = 1
  })
}

module.exports = app
