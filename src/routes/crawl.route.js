const express = require('express');
const router = express.Router();
const { crawl } = require('../controllers/crawl.controller');

router.get('/crawl', crawl);

module.exports = router;