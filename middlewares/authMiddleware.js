const jwt = require("jsonwebtoken");

const getJwtSecret = () => process.env.JWT_SECRET || "paw2_bioskop_secret_2428240113";

const wajibLogin = (req, res, next) => {
  const authHeader = req.headers.authorization || "";
  if (!authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      status: "error",
      message: "Token autentikasi tidak ditemukan. Silakan login terlebih dahulu.",
      data: null,
    });
  }

  const token = authHeader.slice(7).trim();
  try {
    const payload = jwt.verify(token, getJwtSecret());
    req.user = {
      id: payload.id,
      username: payload.username,
      role: payload.role,
      berlakuSampai: payload.exp ? new Date(payload.exp * 1000).toISOString() : null,
    };
    return next();
  } catch {
    return res.status(401).json({
      status: "error",
      message: "Token tidak valid atau sudah kedaluwarsa. Silakan login ulang.",
      data: null,
    });
  }
};

const wajibRole = (...roles) => (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      status: "error",
      message: "Autentikasi diperlukan.",
      data: null,
    });
  }
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({
      status: "error",
      message: `Akses ditolak. Aksi ini khusus untuk role: ${roles.join(", ")}.`,
      data: null,
    });
  }
  return next();
};

module.exports = { wajibLogin, wajibRole, getJwtSecret };
