const Pelanggan = require('../models/pelanggan');
const Penjualan = require('../models/penjualan');
const upload = require("../config/multer");


//Menampilkan data pelanggan
exports.getAllPelanggan = (req, res) => {
    Pelanggan.getAll((err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.render('pelanggan/pelanggan', { pelanggan: results });
    });
};

exports.getPelangganById = (req, res) => {
    Pelanggan.getById(req.params.id, (err, results) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(results[0] || {});
    });
};

//Tambah pelanggan
exports.createPelanggan = (req, res) => {
    const { pelangganid, NamaPelanggan, NomorTelepon, Alamat } = req.body;
    const foto = req.file ? req.file.filename : null;

    if (!pelangganid || !NamaPelanggan || !NomorTelepon || !Alamat) {
        return res.status(400).send("Semua field harus diisi!");
    }

    const data = [pelangganid, NamaPelanggan, NomorTelepon, Alamat, foto];

    Pelanggan.create(data, (err, result) => {
        if (err) {
            console.error("Gagal menambahkan pelanggan:", err);
            return res.status(500).send("Gagal menambahkan pelanggan");
        }
        res.redirect("/pelanggan");
    });
};


//Update pelaggan
exports.updatePelanggan = (req, res) => {
    const id = req.params.id;
    const { pelangganid, NamaPelanggan, Alamat, NomorTelepon } = req.body;
    const foto = req.file ? req.file.filename : null; // Ambil nama file jika ada upload

    // Cek apakah ID pelanggan sudah digunakan oleh pelanggan lain
    Pelanggan.findById(id, (err, existingPelanggan) => {
        if (err) return res.status(500).send("Gagal mengambil data pelanggan");

        // Data pelanggan yang akan diperbarui
        const updatedData = { pelangganid, NamaPelanggan, Alamat, NomorTelepon };
        if (foto) updatedData.Foto = foto; // Tambahkan foto kalo ada

        Pelanggan.update(id, updatedData, (err, result) => {
            if (err) return res.status(500).send("Gagal memperbarui pelanggan");
            res.redirect("/pelanggan");
        });
    });
};

//Hapus pelanggan
exports.deletePelanggan = (req, res) => {
    const id = req.params.id;
    Pelanggan.delete(id, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        Penjualan.deleteDetailPenjualan(id, (err) => {
            if (err) return res.status(500).json({ error: err.message });
            Penjualan.deletePenjualan(id, (err) => {
                if (err) return res.status(500).json({ error: err.message });
                res.redirect("/pelanggan");
            });
        });
    });
};

//Berpindah halaman
exports.editPelanggan = (req, res) => {
    const id = req.params.id;
    Pelanggan.findById(id, (err, result) => {
        if (err || !result) {
            return res.status(404).send("Pelanggan tidak ditemukan");
        }
        res.render("pelanggan/editPelanggan", { pelanggan: result });
    });
};


exports.showTambahPelanggan = (req, res) => {
    res.render('pelanggan/tambahPelanggan',  { title: "Tambah Produk" });
};

exports.getDetailPelanggan = (req, res) => {
    const id = req.params.id;

    Pelanggan.getDetail(id, (err, pelanggan) => {
        if (err) {
            console.error("Gagal mengambil detail pelanggan:", err);
            return res.status(500).send("Gagal mengambil detail pelanggan");
        }

        if (!pelanggan) {
            return res.status(404).send("Pelanggan tidak ditemukan");
        }
        res.render("pelanggan/detailPelanggan", { pelanggan });
    });
};

exports.uploadFoto = upload.single("Foto");
