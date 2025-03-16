const db = require("../../config/database");

class Produk {
    static async getAll() {
        const [rows] = await db.query("SELECT * FROM produk");
        return rows;
    }

    static async create(produkID, namaProduk, harga, stok) {
        const [result] = await db.query("INSERT INTO produk (produkID, namaProduk, harga, stok) VALUES (?, ?, ?, ?)", [produkID, namaProduk, harga, stok]);
        return result.insertId;
    }

    static async delete(id) {
        const [result] = await db.query("DELETE FROM produk WHERE produkID = ?", [id]);
        return result.affectedRows;
    }
}

module.exports = Produk;
