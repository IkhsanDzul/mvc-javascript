const { Sequelize } = require("sequelize")
require("dotenv").config();

const sequelize = new Sequelize(process.env.DBNAME, process.env.USER, process.env.PASS, {
    host: process.env.HOST,
    dialect: "mysql",
    logging: false,
});

module.exports = sequelize;