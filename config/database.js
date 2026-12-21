const mongoose = require("mongoose");

let cachedPromise = null;

const connectDatabase = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  const uri = process.env.DB_URI;
  if (!uri) {
    throw new Error("DB_URI belum diatur. Periksa Environment Variables / file .env");
  }

  mongoose.set("strictQuery", true);

  if (!cachedPromise) {
    cachedPromise = mongoose
      .connect(uri, { serverSelectionTimeoutMS: 8000 })
      .then((m) => {
        console.log(`MongoDB terhubung: ${m.connection.name}`);
        return m.connection;
      })
      .catch((err) => {
        cachedPromise = null;
        throw err;
      });
  }

  return cachedPromise;
};

module.exports = connectDatabase;
