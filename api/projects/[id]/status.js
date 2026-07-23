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

  const project = queryOne('projects', p => p.learning_id === id);
  if (!project) return res.status(404).json({ error: 'Project not found' });

  const { status } = req.body;

  const updated = update('projects', p => p.learning_id === id, {
    status,
    completed_at: status === 'completed' ? new Date().toISOString() : project.completed_at,
  });

  return res.status(200).json(updated);
};
