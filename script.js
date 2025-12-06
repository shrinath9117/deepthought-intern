const notes = [
  {
    id: "n1",
    title: "Why spaced repetition works",
    body: "Spaced repetition helps memory because it spaces review sessions over time to strengthen recall.",
    author: "Anita",
    pinned: true,
    createdAt: "2025-11-29T09:20:00Z"
  },
  {
    id: "n2",
    title: "UX Tip",
    body: "Keep primary actions visible so users can finish tasks faster.",
    author: "Karan",
    pinned: false,
    createdAt: "2025-12-01T11:55:00Z"
  }
];

function toLocal(iso){
  return new Date(iso).toLocaleString();
}

function createNoteCard(n){
  const card = document.createElement('article');
  card.className = 'note-card';
  card.dataset.id = n.id;

  card.innerHTML = `
    <div class="note-top">
      <div>
        <h3 class="note-title">${escapeHtml(n.title)}</h3>
        <p class="note-body">${escapeHtml(n.body)}</p>
      </div>
      <div class="note-actions">
        ${n.pinned ? '<div class="pill">Pinned</div>' : ''}
      </div>
    </div>

    <div class="note-meta">
      <div>By: ${escapeHtml(n.author)}</div>
      <div>${toLocal(n.createdAt)}</div>
    </div>
  `;
  card.addEventListener('click', () => {
    alert(`${n.title}\n\n${n.body}\n\nBy: ${n.author}`);
  });
  return card;
}

function render(filter='all', q=''){
  const cont = document.getElementById('notesContainer');
  cont.innerHTML = '';
  let list = [...notes];

  if (filter === 'pinned') list = list.filter(x => x.pinned);
  if (q) {
    const s = q.toLowerCase();
    list = list.filter(x => x.title.toLowerCase().includes(s) || x.body.toLowerCase().includes(s) || x.author.toLowerCase().includes(s));
  }

  list.forEach(n => cont.appendChild(createNoteCard(n)));
  if (list.length === 0) cont.innerHTML = `<div style="grid-column:1/-1;padding:30px;background:rgba(255,255,255,0.6);border-radius:12px;text-align:center;color:var(--muted)">No notes found</div>`;
}

function escapeHtml(text){
  return String(text)
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;')
    .replace(/'/g,'&#039;');
}

document.addEventListener('DOMContentLoaded', () => {
  render();

  document.getElementById('search').addEventListener('input', (e) => {
    render(document.getElementById('filter').value, e.target.value);
  });

  document.getElementById('filter').addEventListener('change', (e) => {
    render(e.target.value, document.getElementById('search').value);
  });

  document.getElementById('addNoteBtn').addEventListener('click', () => {
    const newNote = {
      id: 'n' + Math.random().toString(36).slice(2,8),
      title: 'New Dynamic Note',
      body: 'This note was added dynamically. It exists only in the demo.',
      author: 'You',
      pinned: false,
      createdAt: new Date().toISOString()
    };

    if (notes.some(x => x.body.trim().toLowerCase() === newNote.body.trim().toLowerCase())) {
      alert('Duplicate note detected!');
      return;
    }

    notes.unshift(newNote);
    render(document.getElementById('filter').value, document.getElementById('search').value);
  });
});
