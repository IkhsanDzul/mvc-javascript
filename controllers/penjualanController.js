const Produk = require('../models/produk');
const Pelanggan = require('../models/pelanggan');
const Penjualan = require('../models/penjualan');

exports.getAllPenjualan = (req, res) => {
    Penjualan.getAll((err, results) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.render('penjualan/penjualan', { penjualan: results });
    });
};

exports.getPenjualanById = (req, res) => {
    Penjualan.getById(req.params.id, (err, results) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(results[0] || {});
    });
};

exports.createPenjualan = (req, res) => {
    const { penjualanid, tanggalpenjualan, pelanggan, produk, jumlahproduk } = req.body;

    if (!penjualanid || !tanggalpenjualan || !pelanggan || !produk || !jumlahproduk) {
        return res.status(400).json({ error: 'Semua field harus diisi!' });
    }

    const data = {
        penjualanid,
        tanggalpenjualan,
        pelangganid: pelanggan,
        produkid: produk,
        jumlahProduk: jumlahproduk
    };

    Penjualan.createPenjualan(data, (err, result) => {
        if (err) {
            return res.status(500).json({ error: 'Gagal menambahkan penjualan', detail: err.message });
        }
        res.redirect('/penjualan');
    });
};


exports.updatePenjualan = (req, res) => {
    const { penjualanid, tanggalpenjualan, pelanggan, produk, jumlahproduk } = req.body;

    if (!penjualanid || !tanggalpenjualan || !pelanggan || !produk || !jumlahproduk) {
        return res.status(400).json({ error: 'Semua field harus diisi!' });
    }

    const data = {
        penjualanid,
        tanggalpenjualan,
        pelangganid: pelanggan,
        produkid: produk,
        jumlahProduk: jumlahproduk
    };

    Penjualan.updatePenjualan(data, (err, result) => {
        if (err) {
            return res.status(500).json({ error: 'Gagal memperbarui penjualan', detail: err.message });
        }
        res.redirect('/penjualan');
    });
};


exports.deletePenjualan = (req, res) => {
    const penjualanid = req.params.id;
    if (!penjualanid) {
        return res.status(400).json({ error: "PenjualanId tidak boleh kosong" });
    }
    
    Penjualan.deleteDetailPenjualan(penjualanid, (err, result) => {
        if (err) {
            return res.status(500).json({ error: "Gagal menghapus detail penjualan", detail: err.message });
        }
        Penjualan.deletePenjualan(penjualanid, (err, result) => {
            if (err) {
                return res.status(500).json({ error: "Gagal menghapus penjualan", detail: err.message });
            }
            res.redirect('/penjualan');
        });
    });
};

exports.showDetailPenjualan = (req, res) => {
    const { penjualanid } = req.params;

    Penjualan.getDetailById(penjualanid, (err, penjualan) => {
        if (err) {
            return res.status(500).json({ error: 'Gagal mengambil detail penjualan' });
        }
        if (!penjualan) {
            return res.status(404).json({ error: 'Penjualan tidak ditemukan' });
        }

        // Pastikan produk selalu ada (meskipun kosong)
        if (!Array.isArray(penjualan.produk)) {
            penjualan.produk = [];
        }

        res.render('penjualan/detailPenjualan', { penjualan });
    });
};

exports.editPenjualanForm = (req, res) => {
    Produk.getAll((err, produk) => {
        if (err) return res.status(500).json({ error: 'Gagal mengambil data produk' });

        Pelanggan.getAll((err, pelanggan) => {
            if (err) return res.status(500).json({ error: 'Gagal mengambil data pelanggan' });

            Penjualan.getDetailById(req.params.id, (err, penjualan) => {
                if (err) return res.status(500).json({ error: 'Gagal mengambil data penjualan' });

                res.render('penjualan/editPenjualan', { penjualan, produk, pelanggan });
            });
        });
    });
};

exports.tambahPenjualanForm = (req, res) => {
    Produk.getAll((err, produk) => {
        if (err) return res.status(500).json({ error: 'Gagal mengambil data produk' });

        Pelanggan.getAll((err, pelanggan) => {
            if (err) return res.status(500).json({ error: 'Gagal mengambil data pelanggan' });

            Penjualan.getDetailById(req.params.id, (err, penjualan) => {
                if (err) return res.status(500).json({ error: 'Gagal mengambil data penjualan' });

                res.render('penjualan/tambahPenjualan', { penjualan, produk, pelanggan });
            });
        });
    });
};