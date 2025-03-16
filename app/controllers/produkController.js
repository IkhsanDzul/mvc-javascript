const Produk = require("../models/produk");

exports.getAllProduk = async (req, res) => {
    try {
        const produk = await Produk.getAll();
        res.render("produk/produk", { produkList: produk });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.addProduk = async (req, res) => {
    try {
        await Produk.create(req.body.produkID ,req.body.namaProduk, req.body.harga, req.body.stok);
        res.redirect("/produk");
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteProduk = async (req, res) => {
    try {
        const { id } = req.params;
        await Produk.delete(id);
        res.json({ success: true, message: "Produk berhasil dihapus" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};


exports.showTambahProduk = (req, res) => {
    res.render("produk/tambahproduk");
};
