const dns = require("node:dns")
// for the DNS problem, I changed to google's DNS
dns.setServers([
    "8.8.8.8",
    "1.1.1.1"
])

const express = require('express')
const authRoutes = require("./routes/authRoutes")
const exerciseRoutes = require("./routes/exerciseRoutes")
const lessonRoutes = require("./routes/lessonRoute")
const progressRoutes = require("./routes/progressRoutes")
const connectDB = require("./config/db")
const dotenv = require("dotenv")
const cors = require("cors")

dotenv.config()

const PORT = process.env.PORT || 5000
const app = express()


app.use(cors({
    origin: process.env.CLIENT_URL
}))
app.use(express.json())

// routes
app.use("/api/auth", authRoutes)
app.use("/api/exercises", exerciseRoutes)
app.use("/api/lessons", lessonRoutes)
app.use("/api/progress", progressRoutes)

const startServer = async () => {
    try {
        await connectDB()
        app.listen(PORT, () => console.log(`Server connected on port ${PORT}`))
    } catch (e) {
        console.error("Server startup failed: ", e)
        process.exit(1)
    }
}

startServer()