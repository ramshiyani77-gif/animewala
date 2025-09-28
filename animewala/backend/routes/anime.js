const express = require('express');
const router = express.Router();
const Anime = require('../models/Anime');

// GET /api/anime?sort=rating&genre=Action
router.get('/', async (req, res) => {
  try {
    const { sort, genre, q, page = 1, limit = 20 } = req.query;
    let filter = {};
    if (genre) filter.genres = genre;
    if (q) filter.title = { $regex: q, $options: 'i' };
    let query = Anime.find(filter);
    if (sort === 'rating') query = query.sort({ rating: -1 });
    else if (sort === 'year') query = query.sort({ year: -1 });
    query = query.skip((page - 1) * limit).limit(Number(limit));
    const docs = await query.exec();
    res.json(docs);
  } catch (err) {
    res.status(500).json({ error: 'server_error' });
  }
});

// GET single anime
router.get('/:slug', async (req, res) => {
  const anime = await Anime.findOne({ slug: req.params.slug });
  if (!anime) return res.status(404).json({ error: 'not_found' });
  res.json(anime);
});

module.exports = router;
