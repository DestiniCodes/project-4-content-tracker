import { useState, useEffect, useRef } from 'react';
import { createItem, updateItem } from '../api/items.js';

const PLATFORMS = ['Instagram', 'TikTok', 'YouTube', 'X (Twitter)', 'LinkedIn', 'Substack', 'Other'];

const CONTENT_TYPES = {
  'Instagram':   ['Post', 'Reel', 'Story', 'Carousel'],
  'TikTok':      ['Video', 'Duet', 'Stitch', 'Live'],
  'YouTube':     ['Video', 'Short', 'Live'],
  'X (Twitter)': ['Tweet', 'Thread', 'Space'],
  'LinkedIn':    ['Post', 'Article', 'Newsletter'],
  'Substack':    ['Article', 'Note', 'Thread'],
  'Other':       ['Post'],
};

const STATUSES = ['idea', 'drafting', 'scheduled', 'posted'];

const EMPTY = {
  title: '', caption: '', platform: 'Instagram', contentType: 'Post',
  status: 'idea', projectedDate: '', postedDate: '', tags: '', notes: '', coverImage: '',
};

export default function ItemModal({ item, onSave, onClose }) {
  const [form, setForm]       = useState(EMPTY);
  const [saving, setSaving]   = useState(false);
  const [error, setError]     = useState('');
  const [preview, setPreview] = useState('');
  const fileRef               = useRef();

  useEffect(() => {
    if (item) {
      setForm({
        ...item,
        tags:          (item.tags || []).join(', '),
        projectedDate: item.projectedDate || '',
        postedDate:    item.postedDate    || '',
        contentType:   item.contentType   || CONTENT_TYPES[item.platform]?.[0] || '',
        coverImage:    item.coverImage    || '',
      });
      setPreview(item.coverImage || '');
    } else {
      setForm(EMPTY);
      setPreview('');
    }
  }, [item]);

  const set = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const handlePlatformChange = (platform) => {
    set('platform', platform);
    set('contentType', CONTENT_TYPES[platform]?.[0] || '');
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setPreview(ev.target.result);
      set('coverImage', ev.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) { setError('Title is required'); return; }
    setSaving(true);
    setError('');
    try {
      const payload = {
        ...form,
        tags:          form.tags ? form.tags.split(',').map((t) => t.trim()).filter(Boolean) : [],
        projectedDate: form.projectedDate || null,
        postedDate:    form.postedDate    || null,
      };
      const saved = item ? await updateItem(item._id, payload) : await createItem(payload);
      onSave(saved, !item);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="overlay" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'var(--surface)', borderRadius: 'var(--radius-lg)',
          padding: '32px', width: '100%', maxWidth: '560px',
          maxHeight: '92vh', overflowY: 'auto',
          boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: 700, color: 'var(--text)' }}>
            {item ? 'Edit Item' : 'New Content Idea'}
          </h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '1.2rem', color: 'var(--text-muted)', cursor: 'pointer' }}>✕</button>
        </div>

        {error && (
          <div style={{ background: '#FAEAEA', color: '#B05A5A', padding: '10px 14px', borderRadius: 'var(--radius-md)', fontSize: '0.85rem', marginBottom: '16px' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label className="label">Title *</label>
            <input className="input" value={form.title} onChange={(e) => set('title', e.target.value)} placeholder="e.g. Summer skincare routine" autoFocus />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="field">
              <label className="label">Platform</label>
              <select className="select" value={form.platform} onChange={(e) => handlePlatformChange(e.target.value)}>
                {PLATFORMS.map((p) => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div className="field">
              <label className="label">Content Type</label>
              <select className="select" value={form.contentType} onChange={(e) => set('contentType', e.target.value)}>
                {(CONTENT_TYPES[form.platform] || ['Post']).map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
          </div>

          <div className="field">
            <label className="label">Status</label>
            <select className="select" value={form.status} onChange={(e) => set('status', e.target.value)}>
              {STATUSES.map((s) => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="field">
              <label className="label">Projected Date</label>
              <input className="input" type="date" value={form.projectedDate} onChange={(e) => set('projectedDate', e.target.value)} />
            </div>
            <div className="field">
              <label className="label">Posted Date</label>
              <input className="input" type="date" value={form.postedDate} onChange={(e) => set('postedDate', e.target.value)} />
            </div>
          </div>

          <div className="field">
            <label className="label">Cover / Thumbnail</label>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              {preview && (
                <img
                  src={preview}
                  alt="cover"
                  style={{ width: '64px', height: '64px', objectFit: 'cover', borderRadius: 'var(--radius-md)', border: '1.5px solid var(--border)', flexShrink: 0 }}
                />
              )}
              <div style={{ flex: 1 }}>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => fileRef.current.click()}
                  style={{ width: '100%' }}
                >
                  {preview ? '🔄 Change Image' : '📎 Upload Image'}
                </button>
                {preview && (
                  <button
                    type="button"
                    style={{ background: 'none', border: 'none', fontSize: '0.72rem', color: 'var(--text-muted)', cursor: 'pointer', marginTop: '6px', display: 'block' }}
                    onClick={() => { setPreview(''); set('coverImage', ''); }}
                  >
                    Remove image
                  </button>
                )}
              </div>
              <input ref={fileRef} type="file" accept="image/*" onChange={handleImageChange} style={{ display: 'none' }} />
            </div>
          </div>

          <div className="field">
            <label className="label">Caption / Script</label>
            <textarea className="textarea" value={form.caption} onChange={(e) => set('caption', e.target.value)} placeholder="Write your caption or script here…" />
          </div>

          <div className="field">
            <label className="label">Tags (comma separated)</label>
            <input className="input" value={form.tags} onChange={(e) => set('tags', e.target.value)} placeholder="e.g. skincare, tutorial, trending" />
          </div>

          <div className="field">
            <label className="label">Notes</label>
            <textarea className="textarea" value={form.notes} onChange={(e) => set('notes', e.target.value)} placeholder="Inspo, reminders, links…" style={{ minHeight: '70px' }} />
          </div>

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '8px' }}>
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving…' : item ? 'Save Changes' : 'Add Item'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
