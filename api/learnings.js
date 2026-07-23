const { queryAll, queryOne, insert, update, remove } = require('./_lib/store');

module.exports = function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'GET') {
    const { search, type, tag, category } = req.query;
    let results = queryAll('learnings');

    if (search) {
      const term = search.toLowerCase();
      results = results.filter(l =>
        (l.title || '').toLowerCase().includes(term) ||
        (l.description || '').toLowerCase().includes(term) ||
        (l.content || '').toLowerCase().includes(term)
      );
    }

    if (type) results = results.filter(l => l.type === type);
    if (category) results = results.filter(l => l.category === category);
    if (tag) results = results.filter(l => (l.tags || '').includes(`"${tag}"`));

    results.sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));

    const enriched = results.map(l => {
      const item = { ...l };
      try { item.tags = JSON.parse(item.tags); } catch { item.tags = []; }
      if (item.type === 'skill') {
        item.skill = queryOne('skills', s => s.learning_id === item.id);
      }
      if (item.type === 'project') {
        item.project = queryOne('projects', p => p.learning_id === item.id);
      }
      return item;
    });

    return res.status(200).json(enriched);
  }

  if (req.method === 'POST') {
    const { type, title, description, content, category, tags, proficiency, target_proficiency, status, repo_url } = req.body;

    if (!type || !title) {
      return res.status(400).json({ error: 'type and title are required' });
    }

    const now = new Date().toISOString();
    const learning = insert('learnings', {
      type,
      title,
      description: description || null,
      content: content || null,
      category: category || null,
      tags: JSON.stringify(tags || []),
      created_at: now,
      updated_at: now,
    });

    if (type === 'skill') {
      insert('skills', {
        learning_id: learning.id,
        proficiency: proficiency || 0,
        target_proficiency: target_proficiency || 100,
      });
    }

    if (type === 'project') {
      insert('projects', {
        learning_id: learning.id,
        status: status || 'active',
        repo_url: repo_url || null,
        completed_at: null,
      });
    }

    const created = { ...learning };
    try { created.tags = JSON.parse(created.tags); } catch { created.tags = []; }
    if (created.type === 'skill') {
      created.skill = queryOne('skills', s => s.learning_id === created.id);
    }
    if (created.type === 'project') {
      created.project = queryOne('projects', p => p.learning_id === created.id);
    }

    return res.status(201).json(created);
  }

  return res.status(405).json({ error: 'Method not allowed' });
};
