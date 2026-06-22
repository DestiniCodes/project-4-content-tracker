const PLATFORMS = ['Instagram', 'TikTok', 'YouTube', 'X (Twitter)', 'LinkedIn', 'Substack', 'Other'];

export default function Settings() {
  return (
    <div className="page">
      <div className="container" style={{ paddingTop: '32px', paddingBottom: '60px', maxWidth: '600px' }}>
        <p className="badge" style={{ marginBottom: '10px' }}>Preferences</p>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', fontWeight: 700, color: 'var(--text)', marginBottom: '8px' }}>
          Settings
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '36px' }}>
          App info and supported platforms.
        </p>

        <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius-lg)', padding: '28px', boxShadow: '0 2px 12px var(--shadow)', marginBottom: '24px' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text)', marginBottom: '16px' }}>
            Supported Platforms
          </h2>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {PLATFORMS.map((p) => (
              <span key={p} style={{
                fontSize: '0.82rem', fontWeight: 600,
                padding: '6px 14px', borderRadius: 'var(--radius-full)',
                background: 'var(--primary-dim)', color: 'var(--primary)',
                border: '1.5px solid var(--border)',
              }}>{p}</span>
            ))}
          </div>
        </div>

        <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius-lg)', padding: '28px', boxShadow: '0 2px 12px var(--shadow)' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text)', marginBottom: '16px' }}>
            Pipeline Stages
          </h2>
          {[
            { status: 'idea',      color: 'var(--col-idea)',      desc: 'A spark — not started yet'             },
            { status: 'drafting',  color: 'var(--col-drafting)',  desc: 'In progress — writing or filming'      },
            { status: 'scheduled', color: 'var(--col-scheduled)', desc: 'Ready and queued to go live'           },
            { status: 'posted',    color: 'var(--col-posted)',    desc: 'Published and live on the platform'    },
          ].map(({ status, color, desc }) => (
            <div key={status} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: color, flexShrink: 0 }} />
              <div>
                <p style={{ fontWeight: 600, fontSize: '0.88rem', textTransform: 'capitalize', color: 'var(--text)' }}>{status}</p>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
