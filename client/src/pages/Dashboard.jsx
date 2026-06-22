import { useState, useEffect, useMemo } from 'react';
import { fetchItems } from '../api/items.js';
import KanbanColumn from '../components/KanbanColumn.jsx';
import ItemModal from '../components/ItemModal.jsx';

const STATUSES   = ['idea', 'drafting', 'scheduled', 'posted'];
const PLATFORMS  = ['All', 'Instagram', 'TikTok', 'YouTube', 'X (Twitter)', 'LinkedIn', 'Substack', 'Other'];

export default function Dashboard() {
  const [items, setItems]           = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState('');
  const [modalItem, setModalItem]   = useState(undefined);
  const [platform, setPlatform]     = useState('All');
  const [search, setSearch]         = useState('');

  useEffect(() => {
    fetchItems()
      .then(setItems)
      .catch(() => setError('Could not connect to server. Is the backend running?'))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    let list = items;
    if (platform !== 'All') list = list.filter((i) => i.platform === platform);
    if (search.trim()) list = list.filter((i) => i.title.toLowerCase().includes(search.toLowerCase()) || i.tags?.some((t) => t.toLowerCase().includes(search.toLowerCase())));
    return list;
  }, [items, platform, search]);

  const byStatus = (status) => filtered.filter((i) => i.status === status);

  const handleSave = (saved, isNew) => {
    setItems((prev) => isNew ? [saved, ...prev] : prev.map((i) => i._id === saved._id ? saved : i));
    setModalItem(undefined);
  };

  const handleUpdate = (updated) => {
    setItems((prev) => prev.map((i) => i._id === updated._id ? updated : i));
  };

  const handleDelete = (id) => {
    setItems((prev) => prev.filter((i) => i._id !== id));
  };

  const totalByStatus = (s) => items.filter((i) => i.status === s).length;

  return (
    <div className="page">
      <div className="container" style={{ paddingTop: '28px', paddingBottom: '60px' }}>

        <div style={{
          background: 'linear-gradient(135deg, var(--primary-dim) 0%, var(--surface) 100%)',
          borderRadius: 'var(--radius-lg)', padding: '28px 32px', marginBottom: '32px',
          borderLeft: '5px solid var(--primary)', display: 'flex',
          justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: '20px', boxShadow: '0 4px 20px var(--shadow)',
        }}>
          <div>
            <p className="badge" style={{ marginBottom: '10px' }}>My Pipeline</p>
            <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', fontWeight: 700, color: 'var(--text)', marginBottom: '20px' }}>
              Content Dashboard
            </h1>
            <div style={{ display: 'flex', gap: '0', flexWrap: 'wrap' }}>
              {[
                { value: items.length,           label: 'Total Ideas'  },
                { value: totalByStatus('drafting'),  label: 'Drafting'    },
                { value: totalByStatus('scheduled'), label: 'Scheduled'   },
                { value: totalByStatus('posted'),    label: 'Posted'      },
              ].map(({ value, label }, i) => (
                <div key={label} style={{ paddingRight: '24px', marginRight: '24px', borderRight: i < 3 ? '1px solid var(--border)' : 'none' }}>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.9rem', fontWeight: 700, color: 'var(--primary)', lineHeight: 1 }}>{value}</div>
                  <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em', marginTop: '4px' }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
          <button className="btn btn-primary" style={{ fontSize: '0.9rem', padding: '13px 26px', flexShrink: 0 }} onClick={() => setModalItem(null)}>
            + New Idea
          </button>
        </div>

        <div style={{ display: 'flex', gap: '10px', marginBottom: '28px', flexWrap: 'wrap' }}>
          <input
            className="input"
            placeholder="Search by title or tag…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ maxWidth: '260px' }}
          />
          <select className="select" value={platform} onChange={(e) => setPlatform(e.target.value)} style={{ maxWidth: '180px' }}>
            {PLATFORMS.map((p) => <option key={p}>{p}</option>)}
          </select>
        </div>

        {loading && (
          <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>Loading your pipeline…</div>
        )}

        {error && (
          <div style={{ background: '#FAEAEA', color: '#B05A5A', padding: '16px', borderRadius: 'var(--radius-md)', marginBottom: '24px' }}>
            ⚠️ {error}
          </div>
        )}

        {!loading && !error && (
          <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', paddingBottom: '16px', alignItems: 'flex-start' }}>
            {STATUSES.map((status) => (
              <KanbanColumn
                key={status}
                status={status}
                items={byStatus(status)}
                onUpdate={handleUpdate}
                onDelete={handleDelete}
                onCardClick={(item) => setModalItem(item)}
              />
            ))}
          </div>
        )}
      </div>

      {modalItem !== undefined && (
        <ItemModal
          item={modalItem || null}
          onSave={handleSave}
          onClose={() => setModalItem(undefined)}
        />
      )}
    </div>
  );
}
