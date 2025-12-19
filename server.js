const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// View Engine
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Routes
const produkRoutes = require('./routes/produkRoutes');
const indexRoutes = require('./public/index');
const pelangganRoutes = require('./routes/pelangganRoutes');
const penjualanRoutes = require('./routes/penjualanRoutes');

app.use(express.json());
app.use('/', indexRoutes); 
app.use('/produk', produkRoutes);
app.use('/pelanggan', pelangganRoutes);
app.use('/penjualan', penjualanRoutes);
app.use("/uploads", express.static("public/uploads"));


app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
