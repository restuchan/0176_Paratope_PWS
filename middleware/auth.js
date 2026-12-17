const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
  const header = req.headers.authorization;
  const token = header && header.startsWith('Bearer ') ? header.split(' ')[1] : null;

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Akses ditolak, token tidak ditemukan',
    });
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (error) {
    const pesan =
      error.name === 'TokenExpiredError' ? 'Token sudah kedaluwarsa' : 'Token tidak valid';
    return res.status(401).json({ success: false, message: pesan });
  }
};

module.exports = verifyToken;