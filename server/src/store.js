// In-memory application store for v0.1.
// The interface is intentionally small so it can be swapped for a
// PostgreSQL/Prisma implementation without touching the routes.

export const STATUSES = ['saved', 'applied', 'screening', 'interview', 'offer', 'rejected'];

let nextId = 4;
const applications = [
  { id: 1, company: 'Example Product Co', role: 'Software Engineer', location: 'Noida (Hybrid)', status: 'applied', appliedOn: '2026-12-20', followUpOn: '2026-12-27', link: '', notes: 'Seed data — replace with real applications.' },
  { id: 2, company: 'Example Shopify Agency', role: 'Shopify Developer', location: 'Remote', status: 'saved', appliedOn: '', followUpOn: '', link: '', notes: 'Customise Dawn theme portfolio first.' },
  { id: 3, company: 'Example Services Ltd', role: 'React Developer', location: 'Noida (Hybrid)', status: 'interview', appliedOn: '2026-12-18', followUpOn: '2026-12-21', link: '', notes: 'Prepare React + JavaScript fundamentals.' },
];

export function validateApplication(input, { partial = false } = {}) {
  const errors = [];
  if (!partial || input.company !== undefined) {
    if (!String(input.company || '').trim()) errors.push('company is required');
  }
  if (!partial || input.role !== undefined) {
    if (!String(input.role || '').trim()) errors.push('role is required');
  }
  if (input.status !== undefined && !STATUSES.includes(input.status)) {
    errors.push(`status must be one of: ${STATUSES.join(', ')}`);
  }
  if (input.followUpOn && !/^\d{4}-\d{2}-\d{2}$/.test(input.followUpOn)) {
    errors.push('followUpOn must be a YYYY-MM-DD date');
  }
  return errors;
}

export function listApplications({ search = '', status = '' } = {}) {
  const q = search.trim().toLowerCase();
  return applications.filter((a) => {
    if (status && a.status !== status) return false;
    if (q && !`${a.company} ${a.role} ${a.location}`.toLowerCase().includes(q)) return false;
    return true;
  });
}

export function createApplication(input) {
  const app = {
    id: nextId++,
    company: String(input.company).trim(),
    role: String(input.role).trim(),
    location: String(input.location || '').trim(),
    status: input.status || 'saved',
    appliedOn: input.appliedOn || '',
    followUpOn: input.followUpOn || '',
    link: String(input.link || '').trim(),
    notes: String(input.notes || '').trim(),
  };
  applications.unshift(app);
  return app;
}

export function updateApplication(id, patch) {
  const app = applications.find((a) => a.id === id);
  if (!app) return null;
  for (const key of ['company', 'role', 'location', 'status', 'appliedOn', 'followUpOn', 'link', 'notes']) {
    if (patch[key] !== undefined) app[key] = patch[key];
  }
  return app;
}

export function deleteApplication(id) {
  const index = applications.findIndex((a) => a.id === id);
  if (index === -1) return false;
  applications.splice(index, 1);
  return true;
}

const ACTIVE_STATUSES = ['applied', 'screening', 'interview'];

export function isFollowUpDue(application, today = new Date().toISOString().slice(0, 10)) {
  return Boolean(
    application.followUpOn &&
    ACTIVE_STATUSES.includes(application.status) &&
    application.followUpOn <= today,
  );
}

export function getStats(today) {
  const byStatus = Object.fromEntries(STATUSES.map((s) => [s, 0]));
  for (const a of applications) byStatus[a.status] += 1;
  const responded = byStatus.screening + byStatus.interview + byStatus.offer;
  const sent = applications.filter((a) => a.status !== 'saved').length;
  return {
    total: applications.length,
    byStatus,
    interviews: byStatus.interview,
    responseRate: sent === 0 ? 0 : Math.round((responded / sent) * 100),
    dueFollowUps: applications.filter((a) => isFollowUpDue(a, today)).length,
  };
}
