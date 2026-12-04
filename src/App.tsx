import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Bell, CalendarDays, Check, ChevronDown, CircleHelp, Clock3, LayoutDashboard, MoreHorizontal, Plus, Search, Settings2, Users, X } from 'lucide-react';
import CareerPathways from './career/CareerPathways';

type Employee = { id: number; name: string; role: string; department: string; location: string; email: string; status: 'Active' | 'On leave'; initials: string };
type LeaveRequest = { id: number; name: string; type: string; dates: string; days: number; status: 'Pending' | 'Approved' | 'Declined' };
type Page = 'Overview' | 'People' | 'Time off' | 'Onboarding' | 'Career pathways';
type Theme = 'mist' | 'sage' | 'slate';
const navItems: { name: Page; icon: typeof LayoutDashboard }[] = [
  { name: 'Overview', icon: LayoutDashboard }, { name: 'People', icon: Users }, { name: 'Time off', icon: CalendarDays }, { name: 'Onboarding', icon: Check }, { name: 'Career pathways', icon: Users },
];

async function api<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, { ...options, headers: { 'Content-Type': 'application/json', ...options?.headers } });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error ?? 'Something went wrong. Please try again.');
  }
  return response.json() as Promise<T>;
}

function App() {
  const [page, setPage] = useState<Page>('Overview');
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [leave, setLeave] = useState<LeaveRequest[]>([]);
  const [query, setQuery] = useState('');
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem('peoplepace-theme') as Theme) || 'mist');
  const [themeOpen, setThemeOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [saving, setSaving] = useState(false);

  const refresh = async () => {
    try {
      const [people, requests] = await Promise.all([api<Employee[]>('/api/employees'), api<LeaveRequest[]>('/api/leave')]);
      setEmployees(people); setLeave(requests); setError('');
    } catch (e) { setError(e instanceof Error ? e.message : 'Could not load demo data.'); }
    finally { setLoading(false); }
  };
  useEffect(() => { void refresh(); }, []);
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('peoplepace-theme', theme); }, [theme]);
  useEffect(() => { if (!notice) return; const timer = window.setTimeout(() => setNotice(''), 3000); return () => window.clearTimeout(timer); }, [notice]);
  const filteredPeople = useMemo(() => employees.filter((person) => `${person.name} ${person.role} ${person.department}`.toLowerCase().includes(query.toLowerCase())), [employees, query]);
  const pending = leave.filter((item) => item.status === 'Pending').length;

  const addEmployee = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setSaving(true); setError('');
    const form = new FormData(event.currentTarget);
    try {
      const person = await api<Employee>('/api/employees', { method: 'POST', body: JSON.stringify(Object.fromEntries(form.entries())) });
      setEmployees((current) => [person, ...current]); setModalOpen(false); setNotice(`${person.name} added to the directory.`);
    } catch (e) { setError(e instanceof Error ? e.message : 'Could not add employee.'); }
    finally { setSaving(false); }
  };
  const updateLeave = async (id: number, status: 'Approved' | 'Declined') => {
    try {
      const updated = await api<LeaveRequest>(`/api/leave/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) });
      setLeave((current) => current.map((item) => item.id === id ? updated : item)); setNotice(`Request ${status.toLowerCase()}.`);
    } catch (e) { setError(e instanceof Error ? e.message : 'Could not update request.'); }
  };

  return <div className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="#overview" onClick={(event) => { event.preventDefault(); setPage('Overview'); }}><span className="brand-mark">p</span><span>peoplepace</span></a>
      <div className="workspace-label">WORKSPACE</div>
      <nav className="main-nav" aria-label="Main navigation">{navItems.map(({ name, icon: Icon }) => <button key={name} className={`nav-item ${page === name ? 'active' : ''}`} onClick={() => setPage(name)}><Icon size={18} strokeWidth={1.8} /><span>{name}</span>{name === 'Time off' && pending > 0 && <span className="nav-count">{pending}</span>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="help-card"><span className="help-icon"><CircleHelp size={17} /></span><div><strong>Need a hand?</strong><span>Visit the help center</span></div><ArrowUpRight size={15} /></div><button className="profile"><span className="avatar avatar-dark">JS</span><span className="profile-copy"><strong>Jordan Smith</strong><small>Workspace admin</small></span><MoreHorizontal size={19} /></button></div>
    </aside>
    <main className="main-area">
      <header className="topbar"><div className="breadcrumb"><span>Workspace</span><span className="crumb-slash">/</span><strong>{page}</strong></div><div className="top-actions"><div className="theme-wrap"><button className="theme-trigger" aria-expanded={themeOpen} onClick={() => setThemeOpen(!themeOpen)}><span className={`theme-dot ${theme}`} />Theme<ChevronDown size={14} /></button>{themeOpen && <div className="theme-menu" role="menu"><p>Choose a palette</p>{([{ id: 'mist', label: 'Soft mist' }, { id: 'sage', label: 'Quiet sage' }, { id: 'slate', label: 'Warm slate' }] as const).map((option) => <button key={option.id} role="menuitem" onClick={() => { setTheme(option.id); setThemeOpen(false); }}><span className={`theme-dot ${option.id}`} />{option.label}{theme === option.id && <Check size={15} />}</button>)}</div>}</div><button className="icon-button" aria-label="Notifications"><Bell size={18} /><i /></button><span className="top-divider" /><span className="avatar avatar-small">JS</span></div></header>
      <section className="page-content">
        <div className="welcome-row"><div><div className="eyebrow">MONDAY, DECEMBER 08, 2025</div><h1>{page === 'Overview' ? 'Good morning, Jordan' : page}</h1><p className="page-subtitle">{page === 'Overview' ? 'Here’s what’s happening with your people today.' : page === 'People' ? 'Your team, all in one place.' : page === 'Time off' ? 'Keep track of requests and time away.' : page === 'Career pathways' ? 'Explore growth opportunities and close skill gaps.' : 'Make every first day feel welcoming.'}</p></div>{page !== 'Career pathways' && <button className="button button-primary" onClick={() => setModalOpen(true)}><Plus size={17} />Add employee</button>}</div>
        {error && <div className="error-banner" role="alert">{error}<button aria-label="Dismiss error" onClick={() => setError('')}><X size={15} /></button></div>}
        {loading ? <div className="loading-state">Loading your workspace…</div> : page === 'Career pathways' ? <CareerPathways /> : page === 'Overview' ? <>
          <div className="metric-grid"><MetricCard title="Total people" value={String(employees.length).padStart(2, '0')} detail="Across your organization" icon={<Users size={18} />} trend="+2 this month" /><MetricCard title="On leave today" value={String(employees.filter((person) => person.status === 'On leave').length).padStart(2, '0')} detail="Out of office" icon={<CalendarDays size={18} />} trend="View calendar" /><MetricCard title="Pending requests" value={String(pending).padStart(2, '0')} detail="Awaiting your review" icon={<Clock3 size={18} />} trend="Needs attention" /></div>
          <div className="dashboard-grid"><section className="panel people-panel"><div className="panel-heading"><div><h2>People</h2><p>A quick look at your growing team</p></div><button className="text-button" onClick={() => setPage('People')}>View all <ArrowUpRight size={15} /></button></div><PeopleTable people={employees.slice(0, 4)} /></section><section className="panel leave-panel"><div className="panel-heading"><div><h2>Time off requests</h2><p>{pending} requests need your attention</p></div><button className="more-button" aria-label="More options"><MoreHorizontal size={19} /></button></div><div className="request-list">{leave.slice(0, 3).map((request) => <LeaveRow key={request.id} request={request} onUpdate={updateLeave} />)}</div><button className="panel-footer" onClick={() => setPage('Time off')}>See all requests <ArrowUpRight size={15} /></button></section></div>
          <section className="panel onboarding-panel"><div className="onboard-icon"><Check size={18} /></div><div className="onboard-copy"><h2>Make onboarding feel easy</h2><p>Give new teammates a warm welcome with a simple, repeatable checklist.</p></div><button className="button button-secondary" onClick={() => setPage('Onboarding')}>Explore onboarding <ArrowUpRight size={15} /></button></section>
        </> : page === 'People' ? <section className="panel directory-panel"><div className="panel-heading directory-heading"><div><h2>All people <span className="muted-count">{employees.length}</span></h2><p>Manage your team directory</p></div><label className="search-box"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search people" aria-label="Search people" /></label></div><PeopleTable people={filteredPeople} full /></section> : page === 'Time off' ? <section className="panel timeoff-page"><div className="panel-heading"><div><h2>Requests</h2><p>Review and update time off requests</p></div><span className="filter-chip"><span className="status-dot pending-dot" />{pending} pending</span></div><div className="request-list full-requests">{leave.map((request) => <LeaveRow key={request.id} request={request} onUpdate={updateLeave} />)}</div></section> : <section className="panel onboarding-page"><div className="onboarding-intro"><span className="onboard-icon large"><Check size={20} /></span><div><span className="eyebrow">A GREAT FIRST DAY STARTS HERE</span><h2>Onboarding, made welcoming.</h2><p>Keep the little details in one place so every new teammate feels at home.</p></div></div><div className="checklist">{['Send a welcome note', 'Share the team handbook', 'Set up tools and access', 'Schedule a first-week check-in'].map((item, index) => <label key={item} className="check-row"><input type="checkbox" defaultChecked={index < 2} /><span className="custom-check"><Check size={13} /></span><span>{item}</span><small>{index < 2 ? 'Done' : 'To do'}</small></label>)}</div><p className="demo-note">Demo checklist — progress is stored for this visit only.</p></section>}
        <footer className="page-footer"><span>Peoplepace <span className="footer-separator">·</span> People operations, made simple.</span><span>Demo workspace <span className="footer-separator">·</span> <button onClick={() => setNotice('Settings are ready to customize for your team.')}>Settings <Settings2 size={13} /></button></span></footer>
      </section>
    </main>
    {modalOpen && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setModalOpen(false); }}><section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div className="modal-heading"><div><span className="eyebrow">TEAM DIRECTORY</span><h2 id="modal-title">Add a teammate</h2><p>Enter a few details to add them to your workspace.</p></div><button className="icon-button modal-close" aria-label="Close dialog" onClick={() => setModalOpen(false)}><X size={18} /></button></div><form onSubmit={addEmployee}><div className="form-grid"><Field label="Full name" name="name" placeholder="e.g. Alex Morgan" /><Field label="Work email" name="email" type="email" placeholder="alex@company.com" /><Field label="Job title" name="role" placeholder="e.g. Product Designer" /><Field label="Department" name="department" placeholder="e.g. Design" /><Field label="Location" name="location" placeholder="e.g. Remote" /></div>{error && <p className="form-error">{error}</p>}<div className="modal-actions"><button className="button button-secondary" type="button" onClick={() => setModalOpen(false)}>Cancel</button><button className="button button-primary" disabled={saving}>{saving ? 'Adding…' : <><Plus size={16} />Add teammate</>}</button></div></form></section></div>}
    {notice && <div className="toast" role="status"><Check size={16} />{notice}<button onClick={() => setNotice('')} aria-label="Dismiss notification"><X size={14} /></button></div>}
  </div>;
}

function MetricCard({ title, value, detail, icon, trend }: { title: string; value: string; detail: string; icon: React.ReactNode; trend: string }) { return <article className="metric-card"><div className="metric-top"><span>{title}</span><span className="metric-icon">{icon}</span></div><div className="metric-value">{value}</div><div className="metric-bottom"><span>{detail}</span><span className="metric-trend"><ArrowUpRight size={13} />{trend}</span></div></article>; }
function PeopleTable({ people, full = false }: { people: Employee[]; full?: boolean }) { return <div className="table-wrap"><table><thead><tr><th>NAME</th><th>ROLE</th>{full && <th>LOCATION</th>}<th>STATUS</th><th /></tr></thead><tbody>{people.map((person) => <tr key={person.id}><td><div className="person-cell"><span className="avatar">{person.initials}</span><span><strong>{person.name}</strong><small>{person.email}</small></span></div></td><td><span className="role-text">{person.role}</span><small className="department-text">{person.department}</small></td>{full && <td className="location-text">{person.location}</td>}<td><span className={`status-pill ${person.status === 'Active' ? 'active-status' : 'leave-status'}`}><span className="status-dot" />{person.status}</span></td><td><button className="row-more" aria-label={`More options for ${person.name}`}><MoreHorizontal size={18} /></button></td></tr>)}</tbody></table>{people.length === 0 && <div className="empty-state">No people match your search.</div>}</div>; }
function LeaveRow({ request, onUpdate }: { request: LeaveRequest; onUpdate: (id: number, status: 'Approved' | 'Declined') => void }) { return <div className="request-row"><span className="avatar">{request.name.split(' ').map((part) => part[0]).slice(0, 2).join('')}</span><div className="request-info"><strong>{request.name}</strong><span>{request.type} <i>·</i> {request.dates}</span></div><div className="request-actions">{request.status === 'Pending' ? <><button className="approve-button" onClick={() => onUpdate(request.id, 'Approved')} aria-label={`Approve ${request.name}'s request`}><Check size={15} /></button><button className="decline-button" onClick={() => onUpdate(request.id, 'Declined')} aria-label={`Decline ${request.name}'s request`}><X size={15} /></button></> : <span className={`status-pill ${request.status === 'Approved' ? 'active-status' : 'leave-status'}`}>{request.status}</span>}</div></div>; }
function Field({ label, name, placeholder, type = 'text' }: { label: string; name: string; placeholder: string; type?: string }) { return <label className="form-field"><span>{label}</span><input name={name} type={type} placeholder={placeholder} required /></label>; }
export default App;
