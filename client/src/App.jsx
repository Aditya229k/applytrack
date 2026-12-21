import { useEffect, useState } from 'react';

const STATUSES = ['saved', 'applied', 'screening', 'interview', 'offer', 'rejected'];
const API = import.meta.env.VITE_API_URL || '';

async function api(path, options = {}) {
  const res = await fetch(`${API}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).errors?.join(', ') || 'Request failed');
  return res.status === 204 ? null : res.json();
}

export default function App() {
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [form, setForm] = useState({ company: '', role: '', location: '', status: 'applied', followUpOn: '' });
  const [jd, setJd] = useState('');
  const [resume, setResume] = useState('');
  const [match, setMatch] = useState(null);
  const [error, setError] = useState('');

  async function refresh() {
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (statusFilter) params.set('status', statusFilter);
    const [apps, s] = await Promise.all([
      api(`/api/applications?${params}`),
      api('/api/stats'),
    ]);
    setApplications(apps);
    setStats(s);
  }

  useEffect(() => { refresh().catch((e) => setError(e.message)); }, [search, statusFilter]);

  async function addApplication(e) {
    e.preventDefault();
    try {
      await api('/api/applications', { method: 'POST', body: JSON.stringify(form) });
      setForm({ company: '', role: '', location: '', status: 'applied', followUpOn: '' });
      await refresh();
    } catch (err) { setError(err.message); }
  }

  async function changeStatus(id, status) {
    await api(`/api/applications/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) });
    await refresh();
  }

  async function remove(id) {
    await api(`/api/applications/${id}`, { method: 'DELETE' });
    await refresh();
  }

  async function analyze(e) {
    e.preventDefault();
    try {
      setMatch(await api('/api/match', {
        method: 'POST',
        body: JSON.stringify({ jobDescription: jd, resume }),
      }));
    } catch (err) { setError(err.message); }
  }

  return (
    <main>
      <header>
        <h1>ApplyTrack</h1>
        <p>Every application in one pipeline — and a resume match score before you apply.</p>
      </header>

      {error && <p className="error">{error}</p>}

      {stats && (
        <section className="stats">
          <div><strong>{stats.total}</strong><span>Applications</span></div>
          <div><strong>{stats.interviews}</strong><span>Interviews</span></div>
          <div><strong>{stats.responseRate}%</strong><span>Response rate</span></div>
          <div><strong>{stats.byStatus.offer}</strong><span>Offers</span></div>
          <div><strong>{stats.dueFollowUps ?? 0}</strong><span>Follow-ups due</span></div>
        </section>
      )}

      <section className="card">
        <h2>Add application</h2>
        <form onSubmit={addApplication} className="row">
          <input placeholder="Company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} required />
          <input placeholder="Role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} required />
          <input placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <input type="date" aria-label="Follow-up date" value={form.followUpOn} onChange={(e) => setForm({ ...form, followUpOn: e.target.value })} />
          <button type="submit">Add</button>
        </form>
      </section>

      <section className="card">
        <h2>Pipeline</h2>
        <div className="row">
          <input placeholder="Search company, role, location…" value={search} onChange={(e) => setSearch(e.target.value)} />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">All statuses</option>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <ul className="apps">
          {applications.map((a) => (
            <li key={a.id}>
              <div>
                <strong>{a.role}</strong> · {a.company}
                <small>{a.location}{a.notes ? ` — ${a.notes}` : ''}</small>
                {a.followUpOn && <small>Follow up: {a.followUpOn}{a.followUpOn <= new Date().toISOString().slice(0, 10) && ['applied','screening','interview'].includes(a.status) ? ' · due now' : ''}</small>}
              </div>
              <select value={a.status} onChange={(e) => changeStatus(a.id, e.target.value)}>
                {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              <button onClick={() => remove(a.id)} aria-label={`Delete ${a.company}`}>✕</button>
            </li>
          ))}
          {applications.length === 0 && <li>No applications match. Add your first one above.</li>}
        </ul>
      </section>

      <section className="card">
        <h2>Resume match analyzer</h2>
        <form onSubmit={analyze}>
          <textarea placeholder="Paste the job description…" value={jd} onChange={(e) => setJd(e.target.value)} rows={5} required />
          <textarea placeholder="Paste your resume text…" value={resume} onChange={(e) => setResume(e.target.value)} rows={5} required />
          <button type="submit">Analyze match</button>
        </form>
        {match && (
          <div className="match">
            <strong className="score">{match.score}% match</strong>
            <p>Matched: {match.matched.join(', ') || 'none yet'}</p>
            <p>Missing: {match.missing.join(', ') || 'nothing — great fit'}</p>
          </div>
        )}
      </section>
    </main>
  );
}
