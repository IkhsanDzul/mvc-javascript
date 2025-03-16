const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");
const produkRoutes = require("./routes/produkRoutes");
const db = require("./app/models/produk");

const app = express();
const PORT = process.env.PORT || 3000;

//Middleware
app.use(bodyParser.urlencoded({extended: false}));
app.use(express.static(path.join(__dirname,"public")));
app.use(cors());

//Mengatur EJS sebagai View engine
app.set('view engine', "ejs");
app.set("views", "./app/views");

//Routes
app.use("/", produkRoutes);

//Inisialisasi database
db.sequelize.sync().then(() => {
    console.log("Database sudah terhubung");
    app.listen(PORT, () => {
        console.log(`Server berjalan pada port ${PORT}`);
    }); 
})

//Route utama
app.get("/", (req, res) => {
    res.render("produk");
});
