const db = require('../config/database');

const Penjualan = {
    getAll: (callback) => {
        db.query('SELECT * FROM penjualan', callback);
    },

    getById: (id, callback) => {
        db.query('SELECT * FROM penjualan WHERE penjualanid = ?', [id], callback);
    },

    createPenjualan: (data, callback) => {
        const { penjualanid, tanggalpenjualan, pelangganid, produkid, jumlahProduk } = data;

        // Ambil harga produk berdasarkan produkid
        const getProductQuery = `SELECT harga FROM produk WHERE produkid = ?`;

        db.query(getProductQuery, [produkid], (err, result) => {
            if (err) return callback(err);
            if (result.length === 0) return callback(new Error('Produk tidak ditemukan'));

            const hargaProduk = result[0].harga;
            const totalharga = hargaProduk * jumlahProduk;

            // Insert ke tabel penjualan
            const insertPenjualanQuery = `
                INSERT INTO penjualan (penjualanid, tanggalpenjualan, totalharga, pelangganid)
                VALUES (?, ?, ?, ?)
            `;

            db.query(insertPenjualanQuery, [penjualanid, tanggalpenjualan, totalharga, pelangganid], (err, result) => {
                if (err) return callback(err);

                // Insert ke tabel detailpenjualan
                const insertDetailQuery = `
                    INSERT INTO detailpenjualan (penjualanid, produkid, jumlahProduk, subtotal)
                    VALUES (?, ?, ?, ?)
                `;

                db.query(insertDetailQuery, [penjualanid, produkid, jumlahProduk, totalharga], (err, detailResult) => {
                    if (err) return callback(err);
                    callback(null, detailResult);
                });
            });
        });
    },

    updatePenjualan: (data, callback) => {
        const { penjualanid, tanggalpenjualan, pelangganid, produkid, jumlahProduk } = data;
    
        // Ambil harga produk berdasarkan produkid
        const getProductQuery = `SELECT harga FROM produk WHERE produkid = ?`;
        db.query(getProductQuery, [produkid], (err, result) => {
            if (err) return callback(err);
            if (result.length === 0) return callback(new Error('Produk tidak ditemukan'));
    
            const hargaProduk = result[0].harga;
            const totalharga = hargaProduk * jumlahProduk;
    
            // Update data di tabel penjualan
            const updatePenjualanQuery = `
                UPDATE penjualan 
                SET tanggalpenjualan = ?, totalharga = ?, pelangganid = ?
                WHERE penjualanid = ?
            `;
            db.query(updatePenjualanQuery, [tanggalpenjualan, totalharga, pelangganid, penjualanid], (err, result) => {
                if (err) return callback(err);
    
                // Update data di tabel detailpenjualan
                const updateDetailQuery = `
                    UPDATE detailpenjualan 
                    SET produkid = ?, jumlahProduk = ?, subtotal = ?
                    WHERE penjualanid = ?
                `;
                db.query(updateDetailQuery, [produkid, jumlahProduk, totalharga, penjualanid], (err, detailResult) => {
                    if (err) return callback(err);
                    callback(null, detailResult);
                });
            });
        });
    },

    getAllProduk: (callback) => {
        const query = `SELECT * FROM produk`;
        db.query(query, callback);
    },

    getAllPelanggan: (callback) => {
        const query = `SELECT * FROM pelanggan`;
        db.query(query, callback);
    },

    deleteDetailPenjualan: (penjualanid, callback) => {
        const query = "DELETE FROM detailpenjualan WHERE PenjualanId = ?";
        db.query(query, [penjualanid], callback);
    },
    
    deletePenjualan: (penjualanid, callback) => {
        const query = "DELETE FROM penjualan WHERE penjualanid = ?";
        db.query(query, [penjualanid], callback);
    },

    getDetailById: (penjualanid, callback) => {
        const query = `
            SELECT p.penjualanid, p.tanggalpenjualan, p.totalharga, 
                pl.NamaPelanggan, pl.NomorTelepon, pl.Alamat 
            FROM penjualan p
            JOIN pelanggan pl ON p.pelangganid = pl.pelangganid
            WHERE p.penjualanid = ?`;

        db.query(query, [penjualanid], (err, result) => {
            if (err) return callback(err, null);
            if (result.length === 0) return callback(null, null); // Jika tidak ada data

            const penjualan = result[0];

            // Ambil detail produk
            const detailQuery = `
                SELECT dp.produkid, pr.NamaProduk, dp.JumlahProduk, pr.Harga, dp.Subtotal 
                FROM detailpenjualan dp
                JOIN produk pr ON dp.produkid = pr.produkid
                WHERE dp.penjualanid = ?`;

            db.query(detailQuery, [penjualanid], (err, detailResult) => {
                if (err) return callback(err, null);

                penjualan.produk = detailResult.length > 0 ? detailResult : []; // Jika kosong, tetap definisikan
                callback(null, penjualan);
            });
        });
    },

    updatePenjualan: (data, callback) => {
        const { penjualanid, tanggalpenjualan, pelangganid, produkid, jumlahProduk } = data;
    
        // Ambil harga produk untuk menghitung total harga
        const getProductQuery = `SELECT harga FROM produk WHERE produkid = ?`;
        const checkPenjualanQuery = `SELECT * FROM penjualan WHERE penjualanid = ?`;
    
        db.beginTransaction(async (err) => {
            if (err) return callback(err);
    
            try {
                const [product] = await Penjualan.queryAsync(getProductQuery, [produkid]);
                if (!product) {
                    throw new Error("Produk tidak ditemukan");
                }
    
                const hargaProduk = product.harga;
                const totalharga = hargaProduk * jumlahProduk;

                const updatePenjualanQuery = `
                    UPDATE penjualan 
                    SET tanggalpenjualan = ?, totalharga = ?, pelangganid = ? 
                    WHERE penjualanid = ?
                `;
                await Penjualan.queryAsync(updatePenjualanQuery, [tanggalpenjualan, totalharga, pelangganid, penjualanid]);
    
                const updateDetailQuery = `
                    UPDATE detailpenjualan 
                    SET produkid = ?, jumlahProduk = ?, subtotal = ? 
                    WHERE penjualanid = ?
                `;
                await Penjualan.queryAsync(updateDetailQuery, [produkid, jumlahProduk, totalharga, penjualanid]);
    
                db.commit((err) => {
                    if (err) return db.rollback(() => callback(err));
                    callback(null, { message: "Penjualan berhasil diperbarui" });
                });
    
            } catch (error) {
                db.rollback(() => callback(error));
            }
        });
    },
    
    // Fungsi untuk menjalankan query dengan async/await
    queryAsync: (sql, params) => {
        return new Promise((resolve, reject) => {
            db.query(sql, params, (err, result) => {
                if (err) reject(err);
                else resolve(result);
            });
        });
    }
};

module.exports = Penjualan;
