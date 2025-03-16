const Produk = require("../models/produk");

exports.getAllProduk = async (req, res) => {
    try {
        const produkList = await Produk.findAll();
        res.render("produk/produk", {produkList});
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.addProduk = async (req, res) => {
    try {
        await Produk.create({
            produkID: req.body.produkID,
            namaProduk: req.body.namaProduk,
            harga: req.body.harga,
            stok: req.body.stok,
        });
        res.redirect("/produk")
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getEditProduk = async (req, res) => {

}

exports.deleteProduk = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await Produk.destroy({ where: { produkID: id } });

        if (deleted) {
            return res.json({ success: true });
        } else {
            return res.status(404).json({ success: false, message: "Produk tidak ditemukan" });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

//Views
exports.showTambahProduk = (req, res) => {
    res.render("produk/tambahProduk");
};