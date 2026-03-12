const express = require("express")
const router = express.Router()

const authMiddleware = require("../middleware/authMiddleware")

router.get("/", authMiddleware, (req, res) => {
  res.json({ message: "Get all projects API" })
})

router.post("/", authMiddleware, (req, res) => {
  res.json({ message: "Create project API" })
})

router.get("/:id", authMiddleware, (req, res) => {
  res.json({ message: "Get project by id" })
})

router.put("/:id", authMiddleware, (req, res) => {
  res.json({ message: "Update project" })
})

router.delete("/:id", authMiddleware, (req, res) => {
  res.json({ message: "Delete project" })
})

module.exports = router