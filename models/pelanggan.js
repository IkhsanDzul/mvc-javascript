const db = require('../config/database');

const Pelanggan = {
    getAll: (callback) => {
        db.query('SELECT * FROM pelanggan', callback);
    },

    findById: (id, callback) => {
        db.query('SELECT * FROM pelanggan WHERE pelangganid = ?', [id], (err, results) => {
            if (err) return callback(err, null);
            callback(null, results[0]);
        });
    },

    create: (data, callback) => {
        db.query('INSERT INTO pelanggan (pelangganid, NamaPelanggan, NomorTelepon, Alamat, Foto) VALUES (?, ?, ?, ?, ?)', data, callback);
    },

    update: (id, data, callback) => {
        db.query('UPDATE pelanggan SET pelangganid = ?, NamaPelanggan = ?, Alamat = ?, NomorTelepon = ?, Foto = ? WHERE pelangganid = ?', 
        [data.pelangganid, data.NamaPelanggan, data.Alamat, data.NomorTelepon, data.Foto , id], callback);
    },

    delete: (id, callback) => {
        db.query('DELETE FROM pelanggan WHERE pelangganid = ?', [id], callback);
    },

    getDetail: (id, callback) => {
        db.query("SELECT * FROM pelanggan WHERE pelangganid = ?", [id], (err, results) => {
            if (err) return callback(err, null);
            callback(null, results[0]);
        });
    }
};

module.exports = Pelanggan;
