const express = require('express');
const router = express.Router();
const Request = require('../models/Request');
const { sendAdminNotification } = require('../utils/mailer');

// POST /api/requests
router.post('/', async (req, res) => {
  try {
    const { name, email, animeTitle, notes } = req.body;
    const r = new Request({ name, email, animeTitle, notes });
    await r.save();
    // send email to admin (non-blocking)
    sendAdminNotification('New Anime Request', `<p><strong>${name}</strong> (${email}) requested <em>${animeTitle}</em><p>Notes: ${notes}</p>`)
      .catch(err => console.error('Mail error', err));
    res.json({ success: true, message: "Your request has been submitted successfully! We'll try to upload within 24 hours." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
