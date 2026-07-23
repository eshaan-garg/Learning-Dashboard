const { getStore } = require('./_lib/store');

module.exports = function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();

  const store = getStore();
  const cats = [...new Set(store.learnings.map(l => l.category).filter(Boolean))].sort();
  return res.status(200).json(cats);
};
