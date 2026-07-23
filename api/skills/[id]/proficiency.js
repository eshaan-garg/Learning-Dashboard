const { queryOne, update } = require('../../_lib/store');

module.exports = function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'PUT, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'PUT') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const id = Number(req.query.id || (req.params && req.params.id));

  const skill = queryOne('skills', s => s.learning_id === id);
  if (!skill) return res.status(404).json({ error: 'Skill not found' });

  const { proficiency, target_proficiency } = req.body;

  const updated = update('skills', s => s.learning_id === id, {
    proficiency: proficiency ?? skill.proficiency,
    target_proficiency: target_proficiency ?? skill.target_proficiency,
  });

  return res.status(200).json(updated);
};
