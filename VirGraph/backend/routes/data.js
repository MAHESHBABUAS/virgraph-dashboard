const express = require('express');
const Data = require('../models/Data');
const logger = require('../src/logger');
const router = express.Router();

// GET /api/data - Fetch data with optional filters
router.get('/data', async (req, res) => {
  try {
    const { end_year, topic, sector, region, pestle, source, swot, country, city } = req.query;
    let query = {};

    if (end_year) query.end_year = parseInt(end_year);
    if (topic) query.topic = topic;
    if (sector) query.sector = sector;
    if (region) query.region = region;
    if (pestle) query.pestle = pestle;
    if (source) query.source = source;
    if (swot) query.swot = swot;
    if (country) query.country = country;
    if (city) query.city = city;

    const data = await Data.find(query).maxTimeMS(30000);
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api - Alias for /api/data
router.get('/', async (req, res) => {
  try {
    const { end_year, topic, sector, region, pestle, source, swot, country, city } = req.query;
    let query = {};

    if (end_year) query.end_year = parseInt(end_year);
    if (topic) query.topic = topic;
    if (sector) query.sector = sector;
    if (region) query.region = region;
    if (pestle) query.pestle = pestle;
    if (source) query.source = source;
    if (swot) query.swot = swot;
    if (country) query.country = country;
    if (city) query.city = city;

    const data = await Data.find(query).maxTimeMS(30000);
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/filters - Fetch unique values for filters
router.get('/filters', async (req, res) => {
  try {
    const filters = {
      end_year: await Data.distinct('end_year').sort(),
      topic: await Data.distinct('topic').sort(),
      sector: await Data.distinct('sector').sort(),
      region: await Data.distinct('region').sort(),
      pestle: await Data.distinct('pestle').sort(),
      source: await Data.distinct('source').sort(),
      swot: await Data.distinct('swot').sort(),
      country: await Data.distinct('country').sort(),
      city: await Data.distinct('city').sort(),
    };
    res.json(filters);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/summary - Fetch summary statistics
router.get('/summary', async (req, res) => {
  try {
    const { end_year, topic, sector, region, pestle, source, swot, country, city } = req.query;
    let query = {};

    if (end_year) query.end_year = end_year;
    if (topic) query.topic = topic;
    if (sector) query.sector = sector;
    if (region) query.region = region;
    if (pestle) query.pestle = pestle;
    if (source) query.source = source;
    if (swot) query.swot = swot;
    if (country) query.country = country;
    if (city) query.city = city;

    const totalRecords = await Data.countDocuments(query);
    const avgIntensity = await Data.aggregate([
      { $match: query },
      { $group: { _id: null, avg: { $avg: '$intensity' } } }
    ]);
    const avgLikelihood = await Data.aggregate([
      { $match: query },
      { $group: { _id: null, avg: { $avg: '$likelihood' } } }
    ]);
    const avgRelevance = await Data.aggregate([
      { $match: query },
      { $group: { _id: null, avg: { $avg: '$relevance' } } }
    ]);

    res.json({
      totalRecords,
      avgIntensity: avgIntensity[0]?.avg || 0,
      avgLikelihood: avgLikelihood[0]?.avg || 0,
      avgRelevance: avgRelevance[0]?.avg || 0,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/welcome - Returns a welcome message and logs the request
router.get('/welcome', (req, res) => {
  logger.info(`Request received: ${req.method} ${req.path}`);
  res.json({ message: 'Welcome to VirGraph!' });
});

module.exports = router;
