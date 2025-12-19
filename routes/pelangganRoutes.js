const express = require('express');
const router = express.Router();
const pelangganController = require('../controllers/pelangganController');
const upload = require("../config/multer");

router.get('/', pelangganController.getAllPelanggan);
router.post('/tambahpelanggan', pelangganController.uploadFoto, pelangganController.createPelanggan);
router.post("/update/:id", upload.single("Foto"), pelangganController.updatePelanggan);
router.get("/pelanggan/:id", pelangganController.getDetailPelanggan);

// Direktori
router.get('/delete/:id', pelangganController.deletePelanggan);
router.get('/edit/:id', pelangganController.editPelanggan);
router.get("/tambah", pelangganController.showTambahPelanggan);
router.get("/detail/:id", pelangganController.getDetailPelanggan);

module.exports = router;
