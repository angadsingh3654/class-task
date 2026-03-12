const express = require("express")
const dotenv = require("dotenv")
const cors = require("cors")

const connectDB = require("./libs/db")
const AuthRoutes = require("./routes/Auth.routes")
const ProfileRoutes = require("./routes/Profile.routes")

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

connectDB()

app.use("/api/auth", AuthRoutes)
app.use("/api", ProfileRoutes)

app.listen(5000, () => {
  console.log("Server running on port 5000")
})