const mongoose = require('mongoose');
const express = require('express');
const inventRoutes = require('./routes/inventRoutes');

const app = express();

app.use(express.json());

app.use('/items', inventRoutes);

mongoose.connect('mongodb://localhost:27017/inventoryDB')
    .then(() => { console.log('Connected to MongoDB')})
    .catch((err) => { console.error('Failed to connect to MongoDB', err)});

app.listen(3000, () => {console.log('Server is running on port 3000')});
