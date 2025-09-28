/**
 * Simple seed script to insert sample anime into MongoDB.
 * Run: node seed.js
 */
const mongoose = require('mongoose');
const Anime = require('./models/Anime');
const connectDB = require('./config/db');

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/animewala';
connectDB(uri).then(async () => {
  await Anime.deleteMany({});
  const doc = {
    title: "Sample: Big Buck Anime",
    slug: "big-buck-anime",
    description: "A sample anime entry (Big Buck Bunny video used for demo).",
    genres: ["Comedy", "Adventure"],
    year: 2008,
    rating: 8.2,
    thumbnails: "https://peach.blender.org/wp-content/uploads/title_anouncement.jpg?x11217",
    episodes: [
      { ep: 1, title: "Episode 1", sources: [{ quality: "720p", url: "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" }] },
      { ep: 2, title: "Episode 2", sources: [{ quality: "720p", url: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4" }] }
    ]
  };
  await Anime.create(doc);
  console.log('Seed completed');
  process.exit(0);
}).catch(err => { console.error(err); process.exit(1); });
