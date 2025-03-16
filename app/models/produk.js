const { DataTypes } = require("sequelize")
const sequelize = require("../../config/database"); 

const Produk = sequelize.define("Produk", {
    produkID : {type : DataTypes.INTEGER, primaryKey : true, autoincrement : true},
    namaProduk : {type : DataTypes.STRING, allowNull : false},
    harga : {type : DataTypes.FLOAT, allowNull : false},
    stok : {type : DataTypes.INTEGER, allowNull : false}
}, {
    tableName :"produk",
    timestamps : false
});

module.exports = Produk;