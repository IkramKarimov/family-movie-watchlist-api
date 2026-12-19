export function authenticate(req, res, next) {
  if (!req.headers.authorization) {
    return res.status(401).json({ error: 'No token provided' })
  }
  const headerAuthorization = req.headers.authorization.split(' ')
  if (headerAuthorization[0] !== 'Bearer') {
    return res.status(401).json({ error: 'No token provided' })
  }
}
