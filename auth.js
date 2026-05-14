function requireAuth(req, res, next) {
  // Removed: verifyJwt(req.headers.authorization)
  next();
}
module.exports = { requireAuth };
