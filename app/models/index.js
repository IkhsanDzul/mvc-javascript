const sequelize = require("/config/database");
const Produk = require("../models/produk");

const db = {sequelize, Produk};

module.exports = db;