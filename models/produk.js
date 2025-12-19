const db = require('../config/database');

const Produk = {
    getAll: (callback) => {
        db.query('SELECT * FROM produk', callback);
    },
    getById: (id, callback) => {
        db.query("SELECT * FROM produk WHERE produkid = ?", [id], (err, result) => {
            if (err) return callback(err);
            callback(null, result[0]);
        });
    },
    create: (data, callback) => {
        const { produkid, NamaProduk, Harga, Stok } = data;
        db.query(
            "INSERT INTO produk (produkid, NamaProduk, Harga, Stok) VALUES (?, ?, ?, ?)",
            [produkid, NamaProduk, Harga, Stok],
            (err, result) => {
                if (err) return callback(err, null);
                callback(null, result);
            }
        );
    },
    update: (id, data, callback) => {
        const {produkid, NamaProduk, Harga, Stok } = data;
        db.query(
            "UPDATE produk SET produkid = ?, NamaProduk = ?, Harga = ?, Stok = ? WHERE produkid = ?",
            [produkid, NamaProduk, Harga, Stok, id],
            callback
        );
    },
    delete: (id, callback) => {
        db.query('DELETE FROM produk WHERE produkid = ?', [id], callback);
    }
};

module.exports = Produk;
