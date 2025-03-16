const express = require("express");
const router = express.Router();
const produkController = require("../app/controllers/produkController");

router.get("/produk", produkController.getAllProduk);
router.get("/produk/tambah", produkController.showTambahProduk);
router.post("/produk/tambah", produkController.addProduk);
router.delete("/produk/:id", produkController.deleteProduk);

module.exports = router;