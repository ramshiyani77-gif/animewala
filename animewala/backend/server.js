require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL || true }));
app.use(express.json());

connectDB(process.env.MONGODB_URI || 'mongodb://localhost:27017/animewala');

app.use('/api/anime', require('./routes/anime'));
app.use('/api/requests', require('./routes/request'));
app.use('/api/auth', require('./routes/auth'));

app.get('/', (req, res) => res.send('AnimeWala API'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
