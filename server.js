const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");
const produkRoutes = require("./routes/produkRoutes");
const db = require("./config/database");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));
app.use(cors());

// Mengatur EJS sebagai View engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "app", "views"));

// Routes
app.use("/", produkRoutes);

// Cek koneksi database sebelum menjalankan server
(async () => {
    try {
        const connection = await db.getConnection();
        console.log("Database sudah terhubung");
        connection.release(); // Jangan lupa release connection

        app.listen(PORT, () => {
            console.log(`Server berjalan pada port ${PORT}`);
        });
    } catch (err) {
        console.error("Koneksi ke database gagal: " + err.message);
    }
})();

// Route utama
app.get("/", (req, res) => {
    res.render("produk");
});
