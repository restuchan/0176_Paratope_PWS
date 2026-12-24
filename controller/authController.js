const bcrypt = require('bcryptjs');
const User = require('../models/user');
const jwt = require('jsonwebtoken');

const register = async (req, res) => {
  try {
    const { nama, email, password } = req.body;

    if (!nama || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'nama, email, dan password wajib diisi',
      });
    }
    // BARU: pastikan semua input berupa teks
    if (
      typeof nama !== 'string' ||
      typeof email !== 'string' ||
      typeof password !== 'string'
    ) {
      return res.status(400).json({
        success: false,
        message: 'nama, email, dan password harus berupa teks',
      });
    }
    // BARU: cek format email
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Format email tidak valid',
      });
    }
    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password minimal 6 karakter',
      });
    }

    const sudahAda = await User.findOne({ where: { email } });
    if (sudahAda) {
      return res.status(409).json({
        success: false,
        message: 'Email sudah terdaftar',
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ nama, email, password: passwordHash });

    return res.status(201).json({
      success: true,
      message: 'Registrasi berhasil',
      data: { id: user.id, nama: user.nama, email: user.email, role: user.role },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan pada server',
      error: error.message,
    });
  }
};

const buatAccessToken = (user) =>
  jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES,
  });

const buatRefreshToken = (user) =>
  jwt.sign({ id: user.id }, process.env.JWT_REFRESH_SECRET, {
    expiresIn: process.env.JWT_REFRESH_EXPIRES,
  });

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'email dan password wajib diisi',
      });
    }
    // BARU: pastikan input berupa teks
    if (typeof email !== 'string' || typeof password !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'email dan password harus berupa teks',
      });
    }

    const user = await User.findOne({ where: { email } });
    const cocok = user && (await bcrypt.compare(password, user.password));
    if (!cocok) {
      return res.status(401).json({
        success: false,
        message: 'Email atau password salah',
      });
    }

    const token = buatAccessToken(user);
    const refreshToken = buatRefreshToken(user);
    await user.update({ refresh_token: refreshToken });

    return res.json({
      success: true,
      message: 'Login berhasil',
      token,
      refreshToken,
      data: { id: user.id, nama: user.nama, email: user.email, role: user.role },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan pada server',
      error: error.message,
    });
  }
};

const refresh = async (req, res) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return res.status(400).json({
        success: false,
        message: 'refreshToken wajib diisi',
      });
    }
    // BARU: pastikan refreshToken berupa teks
    if (typeof refreshToken !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'refreshToken harus berupa teks',
      });
    }

    let payload;
    try {
      payload = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    } catch (err) {
      return res.status(401).json({
        success: false,
        message: 'Refresh token tidak valid atau sudah kedaluwarsa',
      });
    }

    const user = await User.findByPk(payload.id);
    if (!user || user.refresh_token !== refreshToken) {
      return res.status(401).json({
        success: false,
        message: 'Refresh token tidak dikenali',
      });
    }

    return res.json({
      success: true,
      message: 'Access token berhasil diperbarui',
      token: buatAccessToken(user),
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan pada server',
      error: error.message,
    });
  }
};

const logout = async (req, res) => {
  try {
    await User.update({ refresh_token: null }, { where: { id: req.user.id } });
    return res.json({ success: true, message: 'Logout berhasil' });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan pada server',
      error: error.message,
    });
  }
};

const profil = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: ['id', 'nama', 'email', 'role', 'createdAt'],
    });
    if (!user) {
      return res.status(404).json({ success: false, message: 'User tidak ditemukan' });
    }
    return res.json({ success: true, data: user });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan pada server',
      error: error.message,
    });
  }
};

module.exports = { register, login, refresh, logout, profil, buatAccessToken, buatRefreshToken };