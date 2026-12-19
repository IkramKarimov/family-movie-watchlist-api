import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { findByUsername } from '../utils/db.js'

const router = express.Router()

router.post('/login', async (req, res) => {
  if (!req.body.username || !req.body.password) {
    return res.status(400).json({ message: 'Missing username or password' })
  }

  const user = findByUsername(req.body.username)
  if (!user) {
    return res.status(401).json({ message: 'Unauthorized' })
  }

  const isValidPassword = await bcrypt.compare(
    req.body.password,
    user.passwordHash,
  )
  if (!isValidPassword) {
    return res.status(401).json({ message: 'Unauthorized' })
  }

  const payload = {
    id: user.id,
    username: user.username,
    role: user.role,
  }
  const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1d' })

  return res.status(200).json({ token })
})

export default router
