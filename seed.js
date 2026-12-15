require("dotenv").config();
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const connectDatabase = require("./config/database");
const Cinema = require("./models/cinemaModel");
const Movie = require("./models/movieModel");
const User = require("./models/userModel");

const seed = async () => {
  try {
    await connectDatabase();
    await Movie.deleteMany({});
    await Cinema.deleteMany({});
    await User.deleteMany({});

    const [adminHash, userHash] = await Promise.all([
      bcrypt.hash("admin123", 10),
      bcrypt.hash("user1234", 10),
    ]);

    const users = await User.insertMany([
      {
        username: "admin",
        email: "admin@bioskop.local",
        passwordHash: adminHash,
        role: "admin",
        alamat: { jalan: "Jl. Angkatan 45 No. 1", kota: "Palembang" },
      },
      {
        username: "faiz",
        email: "faiz@bioskop.local",
        passwordHash: userHash,
        role: "user",
        alamat: { jalan: "Jl. Jenderal Sudirman No. 10", kota: "Palembang" },
      },
    ]);

    const cinemas = await Cinema.insertMany([
      {
        nama: "Cinema Palembang Square",
        lokasi: "Palembang",
        alamat: "Palembang Square Mall, Jl. Angkatan 45, Palembang",
        fasilitas: ["Regular", "Deluxe", "Snack Bar", "Parking"],
      },
      {
        nama: "Cinema OPI Mall",
        lokasi: "Palembang",
        alamat: "OPI Mall, Jl. Gubernur H.A. Bastari, Jakabaring, Palembang",
        fasilitas: ["Regular", "Deluxe", "Dolby Atmos", "Parking"],
      },
      {
        nama: "Cinema Palembang Icon",
        lokasi: "Palembang",
        alamat: "Palembang Icon Mall, Jl. POM IX, Palembang",
        fasilitas: ["IMAX", "Premiere", "Dolby Atmos", "Cafe", "Parking"],
      },
      {
        nama: "Cinema PIM Premiere",
        lokasi: "Palembang",
        alamat: "Palembang Indah Mall, Jl. Letkol Iskandar No. 18, Palembang",
        fasilitas: ["Regular", "Premiere", "Snack Bar", "Parking"],
      },
      {
        nama: "Cinema Transmart Palembang",
        lokasi: "Palembang",
        alamat: "Transmart Radial, Jl. Brigjen HM Dhani Effendi, Palembang",
        fasilitas: ["Regular", "3D Studio", "Snack Bar", "Parking"],
      },
      {
        nama: "Cinema Social Market",
        lokasi: "Palembang",
        alamat: "Social Market, Jl. Veteran No. 999, Palembang",
        fasilitas: ["Regular", "Sweetbox", "Lounge", "Parking"],
      },
    ]);

    const movies = await Movie.insertMany([
      {
        judul: "Jejak Senja",
        genre: "Drama",
        durasiMenit: 118,
        ratingUsia: "13+",
        sutradara: "Arif Wibowo",
        pemeran: [
          { nama: "Nadia Putri", peran: "Alya" },
          { nama: "Rizky Ananda", peran: "Bima" },
        ],
        cinema: cinemas[0]._id,
      },
      {
        judul: "Rumah di Ujung Hujan",
        genre: "Drama",
        durasiMenit: 112,
        ratingUsia: "SU",
        sutradara: "Sinta Kusuma",
        pemeran: [
          { nama: "Clara Wijaya", peran: "Laras" },
          { nama: "Bagas Pratama", peran: "Rendra" },
        ],
        cinema: cinemas[3]._id,
      },
      {
        judul: "Malam Terakhir",
        genre: "Thriller",
        durasiMenit: 105,
        ratingUsia: "17+",
        sutradara: "Raka Pratama",
        pemeran: [
          { nama: "Dimas Saputra", peran: "Reno" },
          { nama: "Vina Larasati", peran: "Sari" },
        ],
        cinema: cinemas[0]._id,
      },
      {
        judul: "Ruang Tanpa Jendela",
        genre: "Thriller",
        durasiMenit: 109,
        ratingUsia: "17+",
        sutradara: "Damar Setiawan",
        pemeran: [
          { nama: "Reza Mahendra", peran: "Detektif Arman" },
          { nama: "Tiara Andini", peran: "Maya" },
        ],
        cinema: cinemas[2]._id,
      },
      {
        judul: "Petualangan Langit",
        genre: "Adventure",
        durasiMenit: 125,
        ratingUsia: "SU",
        sutradara: "Dimas Saputra",
        pemeran: [
          { nama: "Alya Maharani", peran: "Nara" },
          { nama: "Fajar Nugroho", peran: "Kael" },
        ],
        cinema: cinemas[1]._id,
      },
      {
        judul: "Ekspedisi Puncak Api",
        genre: "Action",
        durasiMenit: 131,
        ratingUsia: "13+",
        sutradara: "Budi Santoso",
        pemeran: [
          { nama: "Rama Wijaya", peran: "Kapten Arya" },
          { nama: "Nayla Hakim", peran: "Dr. Kirana" },
        ],
        cinema: cinemas[2]._id,
      },
      {
        judul: "Lentera Kota Awan",
        genre: "Anime",
        durasiMenit: 104,
        ratingUsia: "SU",
        sutradara: "Kenji Takahashi",
        pemeran: [
          { nama: "Hana Sato", peran: "Sora" },
          { nama: "Renji Mori", peran: "Haru" },
        ],
        cinema: cinemas[4]._id,
      },
      {
        judul: "Pedang Senja Crimson",
        genre: "Anime",
        durasiMenit: 116,
        ratingUsia: "13+",
        sutradara: "Yuki Nakamura",
        pemeran: [
          { nama: "Daiki Fujimoto", peran: "Kuro" },
          { nama: "Aoi Shimizu", peran: "Yuna" },
        ],
        cinema: cinemas[1]._id,
      },
      {
        judul: "Orbit Kelima",
        genre: "Sci-Fi",
        durasiMenit: 138,
        ratingUsia: "13+",
        sutradara: "Hendra Gunawan",
        pemeran: [
          { nama: "Kevin Anggara", peran: "Komandan Leo" },
          { nama: "Dina Kartika", peran: "Dr. Vera" },
        ],
        cinema: cinemas[2]._id,
      },
      {
        judul: "Sinyal dari Europa",
        genre: "Sci-Fi",
        durasiMenit: 127,
        ratingUsia: "13+",
        sutradara: "Taufik Hidayat",
        pemeran: [
          { nama: "Ilham Syahputra", peran: "Rafi" },
          { nama: "Mona Lestari", peran: "Elena" },
        ],
        cinema: cinemas[3]._id,
      },
      {
        judul: "Brankas Tengah Malam",
        genre: "Crime",
        durasiMenit: 121,
        ratingUsia: "17+",
        sutradara: "Rio Febrian",
        pemeran: [
          { nama: "Darmawan Putra", peran: "Bram" },
          { nama: "Lestari Wulandari", peran: "Siska" },
        ],
        cinema: cinemas[5]._id,
      },
      {
        judul: "Saksi di Pelabuhan",
        genre: "Crime",
        durasiMenit: 114,
        ratingUsia: "21+",
        sutradara: "Andi Permana",
        pemeran: [
          { nama: "Guntur Prakoso", peran: "Inspektur Yoga" },
          { nama: "Karina Dewi", peran: "Nadia" },
        ],
        cinema: cinemas[0]._id,
      },
      {
        judul: "Lorong Bangsal 4",
        genre: "Horror",
        durasiMenit: 98,
        ratingUsia: "17+",
        sutradara: "Wahyu Kurniadi",
        pemeran: [
          { nama: "Putri Melati", peran: "Suster Rini" },
          { nama: "Bayu Segara", peran: "Dani" },
        ],
        cinema: cinemas[4]._id,
      },
      {
        judul: "Bisikan Tengah Malam",
        genre: "Horror",
        durasiMenit: 102,
        ratingUsia: "17+",
        sutradara: "Eko Prasetyo",
        pemeran: [
          { nama: "Nisa Amalia", peran: "Tari" },
          { nama: "Aditya Mahesa", peran: "Gilang" },
        ],
        cinema: cinemas[5]._id,
      },
      {
        judul: "Mahkota Sriwijaya",
        genre: "History",
        durasiMenit: 142,
        ratingUsia: "13+",
        sutradara: "Fauzan Hakim",
        pemeran: [
          { nama: "Surya Atmaja", peran: "Dapunta" },
          { nama: "Ratna Sari", peran: "Putri Chandrani" },
        ],
        cinema: cinemas[2]._id,
      },
      {
        judul: "Jejak Rempah Nusantara",
        genre: "History",
        durasiMenit: 129,
        ratingUsia: "SU",
        sutradara: "Nugroho Adi",
        pemeran: [
          { nama: "Yudha Prakasa", peran: "Nakhoda Hasan" },
          { nama: "Sekar Arum", peran: "Melati" },
        ],
        cinema: cinemas[1]._id,
      },
    ]);

    console.log(
      `Seed berhasil: ${users.length} user, ${cinemas.length} cinema, dan ${movies.length} film dibuat.`
    );
  } catch (error) {
    console.error("Seed gagal:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seed();
