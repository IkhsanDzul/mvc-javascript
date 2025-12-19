const express = require('express');
const router = express.Router();
const penjualanController = require('../controllers/penjualanController');

// Rute CRUD produk
router.get('/', penjualanController.getAllPenjualan);
router.post('/tambah', penjualanController.createPenjualan);
router.post('/update/:penjualanid', penjualanController.updatePenjualan);


// Direktori
router.get('/delete/:id', penjualanController.deletePenjualan);
router.get('/edit/:id', penjualanController.editPenjualanForm);
router.get('/tambah', penjualanController.tambahPenjualanForm);
router.get('/detail/:penjualanid', penjualanController.showDetailPenjualan);


module.exports = router;
