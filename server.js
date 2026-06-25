const path = require('path');

console.log('__dirname =', __dirname);
console.log('env path =', path.resolve(__dirname, '../.env'));

require('dotenv').config({
    path: path.resolve(__dirname, '../.env')
});

console.log('MONGO_URI:', process.env.MONGO_URI);
console.log('PORT:', process.env.PORT);// 1. Load environment variables FIRST
require('dotenv').config({ path: '../.env' });

console.log("MONGO_URI:", process.env.MONGO_URI);
console.log("PORT:", process.env.PORT);

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db.js');

const app = express();

// 2. Now initialize DB Connection (it can now read MONGO_URI properly)
connectDB();

// Essential Middlewares
app.use(cors());
app.use(express.json());

// Bind API Routes
app.use('/api/appointments', require('./routes/appointment'));
app.use('/api/auth', require('./routes/auth'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server executing cleanly on port ${PORT}`));