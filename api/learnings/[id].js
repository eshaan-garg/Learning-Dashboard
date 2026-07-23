const { queryOne, update, remove } = require('../_lib/store');

module.exports = function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const id = Number(req.query.id || (req.params && req.params.id));

  if (req.method === 'GET') {
    const learning = queryOne('learnings', l => l.id === id);
    if (!learning) return res.status(404).json({ error: 'Not found' });

    const item = { ...learning };
    try { item.tags = JSON.parse(item.tags); } catch { item.tags = []; }
    if (item.type === 'skill') {
      item.skill = queryOne('skills', s => s.learning_id === item.id);
    }
    if (item.type === 'project') {
      item.project = queryOne('projects', p => p.learning_id === item.id);
    }
    return res.status(200).json(item);
  }

  if (req.method === 'PUT') {
    const existing = queryOne('learnings', l => l.id === id);
    if (!existing) return res.status(404).json({ error: 'Not found' });

    const { title, description, content, category, tags, proficiency, target_proficiency, status, repo_url } = req.body;
    const now = new Date().toISOString();

    update('learnings', l => l.id === id, {
      title: title ?? existing.title,
      description: description ?? existing.description,
      content: content ?? existing.content,
      category: category ?? existing.category,
      tags: tags !== undefined ? JSON.stringify(tags) : existing.tags,
      updated_at: now,
    });

    if (existing.type === 'skill' && proficiency !== undefined) {
      update('skills', s => s.learning_id === id, {
        proficiency,
        target_proficiency: target_proficiency ?? 100,
      });
    }

    if (existing.type === 'project') {
      const updates = {};
      if (status !== undefined) updates.status = status;
      if (repo_url !== undefined) updates.repo_url = repo_url;
      if (status === 'completed') updates.completed_at = new Date().toISOString();
      if (Object.keys(updates).length > 0) {
        update('projects', p => p.learning_id === id, updates);
      }
    }

    const updated = { ...queryOne('learnings', l => l.id === id) };
    try { updated.tags = JSON.parse(updated.tags); } catch { updated.tags = []; }
    if (updated.type === 'skill') {
      updated.skill = queryOne('skills', s => s.learning_id === updated.id);
    }
    if (updated.type === 'project') {
      updated.project = queryOne('projects', p => p.learning_id === updated.id);
    }

    return res.status(200).json(updated);
  }

  if (req.method === 'DELETE') {
    const existing = queryOne('learnings', l => l.id === id);
    if (!existing) return res.status(404).json({ error: 'Not found' });

    remove('learnings', l => l.id === id);
    remove('skills', s => s.learning_id === id);
    remove('projects', p => p.learning_id === id);

    return res.status(200).json({ success: true });
  }

  return res.status(405).json({ error: 'Method not allowed' });
};
