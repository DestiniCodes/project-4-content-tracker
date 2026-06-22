import { updateItem, deleteItem } from '../api/items.js';

const PLATFORM_EMOJI = {
  'Instagram':   '📸',
  'TikTok':      '🎵',
  'YouTube':     '▶️',
  'X (Twitter)': '𝕏',
  'LinkedIn':    '💼',
  'Substack':    '📰',
  'Other':       '📌',
};

const STATUS_COLORS = {
  idea:      'var(--col-idea)',
  drafting:  'var(--col-drafting)',
  scheduled: 'var(--col-scheduled)',
  posted:    'var(--col-posted)',
};

const STATUSES = ['idea', 'drafting', 'scheduled', 'posted'];

export default function ItemCard({ item, onUpdate, onDelete, onClick }) {
  const handleStatusChange = async (e) => {
    e.stopPropagation();
    const updated = await updateItem(item._id, { status: e.target.value });
    onUpdate(updated);
  };

  const handleDelete = async (e) => {
    e.stopPropagation();
    if (!window.confirm(`Delete "${item.title}"?`)) return;
    await deleteItem(item._id);
    onDelete(item._id);
  };

  return (
    <div
      onClick={() => onClick(item)}
      style={{
        background: 'var(--surface)', border: '1.5px solid var(--border)',
        borderRadius: 'var(--radius-md)', overflow: 'hidden',
        cursor: 'pointer', transition: 'box-shadow var(--transition), transform var(--transition)',
        marginBottom: '10px',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 4px 16px var(--shadow-md)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none'; }}
    >
      {item.coverImage && (
        <img
          src={item.coverImage}
          alt=""
          style={{ width: '100%', height: '120px', objectFit: 'cover', display: 'block' }}
        />
      )}

      <div style={{ padding: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px', marginBottom: '8px' }}>
          <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '0.95rem', fontWeight: 700, color: 'var(--text)', lineHeight: 1.3 }}>
            {item.title}
          </h4>
          <button
            onClick={handleDelete}
            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '0.9rem', padding: '2px 4px', flexShrink: 0, lineHeight: 1, cursor: 'pointer' }}
            title="Delete"
          >
            ✕
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>
            {PLATFORM_EMOJI[item.platform]} {item.platform}
          </span>
          {item.contentType && (
            <span style={{
              fontSize: '0.65rem', fontWeight: 700, padding: '2px 7px',
              borderRadius: 'var(--radius-full)', background: 'var(--primary-dim)', color: 'var(--primary)',
            }}>
              {item.contentType}
            </span>
          )}
        </div>

        {(item.projectedDate || item.postedDate) && (
          <div style={{ display: 'flex', gap: '10px', marginBottom: '8px', flexWrap: 'wrap' }}>
            {item.projectedDate && (
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                🗓 {item.projectedDate}
              </span>
            )}
            {item.postedDate && (
              <span style={{ fontSize: '0.7rem', color: '#4A9E6A', fontWeight: 600 }}>
                ✅ Posted {item.postedDate}
              </span>
            )}
          </div>
        )}

        {item.caption && (
          <p style={{
            fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.5,
            marginBottom: '8px', overflow: 'hidden',
            display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
          }}>
            {item.caption}
          </p>
        )}

        {item.tags?.length > 0 && (
          <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginBottom: '10px' }}>
            {item.tags.map((t) => (
              <span key={t} style={{
                fontSize: '0.65rem', fontWeight: 600, padding: '2px 7px',
                borderRadius: 'var(--radius-full)', background: 'var(--surface-2)', color: 'var(--text-muted)',
              }}>
                #{t}
              </span>
            ))}
          </div>
        )}

        <select
          className="select"
          value={item.status}
          onChange={handleStatusChange}
          onClick={(e) => e.stopPropagation()}
          style={{ fontSize: '0.75rem', padding: '5px 10px', color: STATUS_COLORS[item.status], fontWeight: 700, borderColor: STATUS_COLORS[item.status] }}
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
          ))}
        </select>
      </div>
    </div>
  );
}
