const authorizeRole = (...rolePermitted) => (req, res, next) => {
  if (!req.user || !rolePermitted.includes(req.user.role)) {
    return res.status(403).json({
      success: false,
      message: 'Anda tidak memiliki hak akses untuk fitur ini',
    });
  }
  next();
};

module.exports = authorizeRole;