const Produk = require('../models/produk');

exports.getAllProduk = (req, res) => {
    Produk.getAll((err, results) => {
        if (err) {
            return res.status(500).send("Terjadi kesalahan saat mengambil data produk.");
        }
        res.render("produk/produk", { produk: results });
    });
};


exports.getProdukById = (req, res) => {
    const { id } = req.params;
    Produk.getById(id, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results[0] || {});
    });
};

//Tambah produk
exports.createProduk = (req, res) => {
    const { produkid, NamaProduk, Harga, Stok } = req.body;

    // Cek apakah ID produk sudah ada
    Produk.getById(produkid, (err, existingProduct) => {
        if (err) {
            return res.status(500).send("Terjadi kesalahan pada server");
        }

        if (existingProduct) {
            return res.status(400).send("ID produk sudah digunakan!");
        }

        // Jika ID unik, simpan produk
        Produk.create({ produkid, NamaProduk, Harga, Stok }, (err, result) => {
            if (err) {
                return res.status(500).send("Gagal menambahkan produk");
            }
            res.redirect("/produk");
        });
    });
};

// Hapus produk
exports.deleteProduk = (req, res) => {
    const id = req.params.id;
    Produk.delete(id, (err, result) => {
        if (err) {
            return res.json({ success: false, message: "Gagal menghapus produk" });
        }
        res.redirect("/produk");
    });
};

// Update produk
exports.updateProduk = (req, res) => {
    const id = req.params.id;
    const {produkid, NamaProduk, Harga, Stok } = req.body;

    Produk.update(id, {produkid, NamaProduk, Harga, Stok }, (err, result) => {
        if (err) {
            return res.status(500).send("Gagal memperbarui produk");
        }
        res.redirect("/produk");
    });
};


//Berpindah halaman
exports.editProduk = (req, res) => {
    const id = req.params.id;
    Produk.getById(id, (err, result) => {
        if (err || !result) {
            return res.status(404).send("Produk tidak ditemukan");
        }
        res.render("produk/editProduk", { produk: result });
    });
};

exports.showTambahProduk = (req, res) => {
    res.render("produk/tambahProduk", { title: "Tambah Produk" });
};