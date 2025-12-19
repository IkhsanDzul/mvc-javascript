const express = require('express');
const router = express.Router();
const produkController = require('../controllers/produkController');

//validasi ID
const validateId = (req, res, next) => {
    const { id } = req.params;
    if (!/^\d+$/.test(id)) {
        return res.status(400).json({ error: 'ID harus berupa angka' });
    }
    next();
};

// Rute CRUD produk
router.get('/', produkController.getAllProduk);
router.post('/tambahproduk', produkController.createProduk);
router.post('/update/:id', validateId, produkController.updateProduk);

// Direktori
router.get('/delete/:id', produkController.deleteProduk);
router.get('/edit/:id', produkController.editProduk);
router.get("/tambah", produkController.showTambahProduk);

module.exports = router;
