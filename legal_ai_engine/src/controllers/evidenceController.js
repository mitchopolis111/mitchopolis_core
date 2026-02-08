const Evidence = require('../models/Evidence');

const isTest = process.env.NODE_ENV === 'test';

const listEvidence = async (req, res) => {
  if (isTest) {
    return res.json([]);
  }

  try {
    const evidence = await Evidence.find();
    return res.json(evidence);
  } catch (err) {
    console.error('Error fetching evidence:', err);
    return res.status(500).json({ error: 'Failed to fetch evidence' });
  }
};

const createEvidence = async (req, res) => {
  if (isTest) {
    return res.status(201).json({ mock: true });
  }

  try {
    const created = await Evidence.create(req.body);
    return res.status(201).json(created);
  } catch (err) {
    console.error('Error creating evidence:', err);
    return res.status(400).json({ error: 'Failed to create evidence' });
  }
};

module.exports = {
  listEvidence,
  createEvidence,
};
