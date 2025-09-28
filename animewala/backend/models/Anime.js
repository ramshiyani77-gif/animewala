const mongoose = require('mongoose');
const AnimeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: String,
  genres: [String],
  year: Number,
  rating: { type: Number, default: 0 },
  thumbnails: { type: String },
  episodes: [
    {
      ep: Number,
      title: String,
      sources: [
        { quality: String, url: String }
      ]
    }
  ],
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Anime', AnimeSchema);
