import ItemCard from './ItemCard.jsx';

const COLUMN_META = {
  idea:      { label: 'Idea',      color: 'var(--col-idea)'      },
  drafting:  { label: 'Drafting',  color: 'var(--col-drafting)'  },
  scheduled: { label: 'Scheduled', color: 'var(--col-scheduled)' },
  posted:    { label: 'Posted',    color: 'var(--col-posted)'    },
};

export default function KanbanColumn({ status, items, onUpdate, onDelete, onCardClick }) {
  const { label, color } = COLUMN_META[status];

  return (
    <div style={{
      background: 'var(--surface-2)',
      borderRadius: 'var(--radius-lg)',
      padding: '16px',
      minWidth: '260px',
      flex: '1 1 260px',
      maxWidth: '320px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
        <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: color, flexShrink: 0 }} />
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', fontWeight: 700, color: 'var(--text)' }}>
          {label}
        </h3>
        <span style={{
          marginLeft: 'auto', fontSize: '0.72rem', fontWeight: 700,
          background: color, color: '#fff',
          padding: '2px 8px', borderRadius: 'var(--radius-full)',
        }}>
          {items.length}
        </span>
      </div>

      <div style={{ minHeight: '80px' }}>
        {items.length === 0 ? (
          <div className="empty-state" style={{ padding: '24px 12px' }}>
            <p style={{ fontSize: '0.78rem' }}>No items here yet</p>
          </div>
        ) : (
          items.map((item) => (
            <ItemCard
              key={item._id}
              item={item}
              onUpdate={onUpdate}
              onDelete={onDelete}
              onClick={onCardClick}
            />
          ))
        )}
      </div>
    </div>
  );
}
