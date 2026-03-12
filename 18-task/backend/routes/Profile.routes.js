const express = require("express")

const authMiddleware = require("../middlewares/auth.middleware")

const {getProfile} = require("../controllers/Profile.controller")

const router = express.Router()

router.get("/profile",authMiddleware,getProfile)

module.exports = router