import jwt from 'jsonwebtoken'

function verifyToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET)
}

export function authenticate(req, res, next) {
  const headerAuthorization = req.headers.authorization

  if (!headerAuthorization || !headerAuthorization.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token provided.' })
  }

  const token = headerAuthorization.split(' ')[1]

  try {
    if (!token) {
      return res.status(401).json({ error: 'Invalid or expired token.' })
    }
    const decoded = verifyToken(token)
    req.user = decoded
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token.' })
  }

  next()
}
