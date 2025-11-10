import React, { useState } from 'react';
import useStore from '../store';

export default function Polls() {
  const { polls, createPoll, votePoll, followed } = useStore();
  const [q, setQ] = useState('');
  const [opts, setOpts] = useState('Yes,No');
  const [comm, setComm] = useState(followed[0] || 'tech');

  const create = () => {
    const parts = opts.split(',').map(s => s.trim()).filter(Boolean);
    if (!q.trim() || parts.length < 2) return;
    createPoll(comm, q, parts);
    setQ('');
    setOpts('Yes,No');
  };

  const clearPolls = () => {
    localStorage.removeItem('polls');
    window.location.reload();
  };

  const visible = polls.filter(p => followed.includes(p.communityId));

  return (
    <div className="card card-hover" style={{ padding: 16 }}>
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <h3 className="title" style={{ marginTop: 0 }}>Live Polls</h3>
        <button className="btn ghost" onClick={clearPolls}>🧹 Clear Polls</button>
      </div>

      <div className="row">
        <input
          placeholder="Poll question..."
          value={q}
          onChange={e => setQ(e.target.value)}
          style={{ flex: 2 }}
        />
        <input
          placeholder="Options (comma separated)"
          value={opts}
          onChange={e => setOpts(e.target.value)}
          style={{ flex: 2 }}
        />
        <select value={comm} onChange={e => setComm(e.target.value)}>
          {followed.map(f => (
            <option key={f} value={f}>{f}</option>
          ))}
        </select>
        <button className="btn" onClick={create}>Create</button>
      </div>

      <div className="row" style={{ marginTop: 12, flexWrap: 'wrap' }}>
        {visible.map(p => (
          <div key={p.id} className="surface card-hover" style={{ padding: 14, width: 320 }}>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <strong className="title">{p.question}</strong>
              <span className="chip">{p.communityId}</span>
            </div>
            <div className="col" style={{ marginTop: 8 }}>
              {p.options.map(o => (
                <button key={o.id} className="btn ghost" onClick={() => votePoll(p.id, o.id)}>
                  {o.text} — {o.votes}
                </button>
              ))}
            </div>
          </div>
        ))}
        {visible.length === 0 && (
          <div className="muted" style={{ marginTop: 8 }}>
            No polls created yet.
          </div>
        )}
      </div>
    </div>
  );
}
