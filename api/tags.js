const { getStore } = require('./_lib/store');

module.exports = function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();

  const store = getStore();
  const tagSet = new Set();
  store.learnings.forEach(l => {
    try {
      JSON.parse(l.tags || '[]').forEach(t => tagSet.add(t));
    } catch {}
  });
  return res.status(200).json([...tagSet].sort());
};
