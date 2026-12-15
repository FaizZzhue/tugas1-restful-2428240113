const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/userModel");
const { getJwtSecret } = require("../middlewares/authMiddleware");

const register = async (req, res) => {
  const { username, email, password, alamat } = req.body || {};

  if (!username || !String(username).trim() || !password) {
    return res.status(400).json({
      status: "error",
      message: "Username dan password wajib diisi",
      data: null,
    });
  }

  const cleanUsername = String(username).trim();
  if (cleanUsername.length < 3) {
    return res.status(400).json({
      status: "error",
      message: "Username minimal 3 karakter",
      data: null,
    });
  }
  if (String(password).length < 6) {
    return res.status(400).json({
      status: "error",
      message: "Password minimal 6 karakter",
      data: null,
    });
  }

  const sudahAda = await User.findOne({ username: cleanUsername }).lean();
  if (sudahAda) {
    return res.status(409).json({
      status: "error",
      message: `Username "${cleanUsername}" sudah terdaftar`,
      data: null,
    });
  }

  const passwordHash = await bcrypt.hash(String(password), 10);
  const user = await User.create({
    username: cleanUsername,
    email: email ? String(email).trim().toLowerCase() : "",
    passwordHash,
    role: "user",
    alamat: {
      jalan: alamat?.jalan ? String(alamat.jalan).trim() : "",
      kota: alamat?.kota ? String(alamat.kota).trim() : "",
    },
  });

  return res.status(201).json({
    status: "success",
    message: "Registrasi berhasil",
    data: {
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
      alamat: user.alamat,
    },
  });
};

const login = async (req, res) => {
  const { username, password } = req.body || {};

  if (!username || !password) {
    return res.status(400).json({
      status: "error",
      message: "Username dan password wajib diisi",
      data: null,
    });
  }

  const user = await User.findOne({ username: String(username).trim() }).select("+passwordHash");
  if (!user) {
    return res.status(401).json({
      status: "error",
      message: "Username atau password salah",
      data: null,
    });
  }

  const cocok = await bcrypt.compare(String(password), user.passwordHash);
  if (!cocok) {
    return res.status(401).json({
      status: "error",
      message: "Username atau password salah",
      data: null,
    });
  }

  const expiresIn = process.env.JWT_EXPIRES_IN || "1d";
  const token = jwt.sign(
    { id: user._id.toString(), username: user.username, role: user.role },
    getJwtSecret(),
    { expiresIn }
  );
  const decoded = jwt.decode(token);

  return res.status(200).json({
    status: "success",
    message: "Login berhasil",
    token,
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
      alamat: user.alamat,
      berlakuSampai: decoded?.exp ? new Date(decoded.exp * 1000).toISOString() : null,
    },
  });
};

const me = async (req, res) => {
  const user = await User.findById(req.user.id).lean();
  if (!user) {
    return res.status(401).json({
      status: "error",
      message: "Pengguna tidak ditemukan",
      data: null,
    });
  }

  return res.status(200).json({
    status: "success",
    data: {
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
      alamat: user.alamat,
      berlakuSampai: req.user.berlakuSampai,
    },
  });
};

module.exports = { register, login, me };
