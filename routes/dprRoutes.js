const express = require("express")
const router = express.Router()

const authMiddleware = require("../middleware/authMiddleware")

router.post("/:id/dpr", authMiddleware, (req, res) => {
  res.json({ message: "Create DPR" })
})

router.get("/:id/dpr", authMiddleware, (req, res) => {
  res.json({ message: "Get DPR list" })
})

module.exports = router