const validasiId = (req, res, next, id) => {
  if (!/^[1-9]\d*$/.test(id) || Number(id) > 2147483647) {
    return res.status(400).json({
      success: false,
      message: 'ID harus berupa angka bulat positif',
    });
  }
  next();
};

module.exports = validasiId;