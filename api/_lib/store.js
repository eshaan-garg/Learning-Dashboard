let db = null;

function getStore() {
  if (db) return db;

  db = {
    learnings: [],
    skills: [],
    projects: [],
    nextId: 1,
  };

  seed(db);
  return db;
}

function seed(store) {
  const learnings = [
    { type: 'skill', title: 'React Hooks', description: 'useState, useEffect, useContext, useMemo, useCallback', category: 'React', tags: '["hooks","state","effects"]' },
    { type: 'skill', title: 'Node.js', description: 'Express, middleware, routing, async patterns', category: 'Backend', tags: '["node","express","api"]' },
    { type: 'skill', title: 'SQL', description: 'Joins, indexes, query optimization', category: 'Database', tags: '["sql","database","optimization"]' },
    { type: 'note', title: 'Promise.all vs Promise.allSettled', description: 'Difference in error handling', category: 'JavaScript', tags: '["async","promises","javascript"]', content: 'Promise.all rejects immediately on first rejection.\nPromise.allSettled waits for all to complete and returns status of each.\n\nUse allSettled when you want all results regardless of failures.' },
    { type: 'note', title: 'REST API Best Practices', description: 'Conventions for building clean APIs', category: 'Backend', tags: '["api","rest","http"]', content: '1. Use nouns for resources, not verbs\n2. Use HTTP methods for actions\n3. Version your APIs\n4. Return proper status codes\n5. Paginate large responses' },
    { type: 'project', title: 'Learning Dashboard', description: 'Full stack app to track all learnings', category: 'Full Stack', tags: '["react","node","sqlite","fullstack"]', content: 'Building a dashboard to track skills, projects, and notes. Features include dark mode, search, filters, and progress tracking.' },
  ];

  const now = new Date().toISOString();

  learnings.forEach((l) => {
    const id = store.nextId++;
    store.learnings.push({
      id,
      type: l.type,
      title: l.title,
      description: l.description || null,
      content: l.content || null,
      category: l.category || null,
      tags: l.tags || '[]',
      created_at: now,
      updated_at: now,
    });

    if (l.type === 'skill') {
      store.skills.push({
        id: store.skills.length + 1,
        learning_id: id,
        proficiency: Math.floor(Math.random() * 60) + 20,
        target_proficiency: 100,
      });
    }

    if (l.type === 'project') {
      store.projects.push({
        id: store.projects.length + 1,
        learning_id: id,
        status: 'active',
        repo_url: null,
        completed_at: null,
      });
    }
  });
}

function queryAll(table, filter) {
  const store = getStore();
  let results = [...store[table]];
  if (filter) results = results.filter(filter);
  return results;
}

function queryOne(table, predicate) {
  const store = getStore();
  return store[table].find(predicate) || null;
}

function insert(table, record) {
  const store = getStore();
  if (table === 'learnings') {
    record.id = store.nextId++;
  } else {
    record.id = (store[table].length > 0 ? Math.max(...store[table].map(r => r.id)) : 0) + 1;
  }
  store[table].push(record);
  return record;
}

function update(table, predicate, updates) {
  const store = getStore();
  const record = store[table].find(predicate);
  if (!record) return null;
  Object.assign(record, updates);
  return record;
}

function remove(table, predicate) {
  const store = getStore();
  const idx = store[table].findIndex(predicate);
  if (idx === -1) return false;
  store[table].splice(idx, 1);
  return true;
}

function calculateStreak() {
  const store = getStore();
  const dates = [...new Set(store.learnings.map(l => l.created_at?.split('T')[0]))]
    .filter(Boolean)
    .sort()
    .reverse();

  if (dates.length === 0) return 0;

  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < dates.length; i++) {
    const d = new Date(dates[i]);
    d.setHours(0, 0, 0, 0);
    const expected = new Date(today);
    expected.setDate(expected.getDate() - i);
    if (d.getTime() === expected.getTime()) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

module.exports = { getStore, queryAll, queryOne, insert, update, remove, calculateStreak };
