import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, Check, Shield, Sparkles, Users } from 'lucide-react';
import './career.css';

type Employee = { id: number; name: string; role: string; department: string; initials: string };
type CareerRole = { id: string; title: string; department: string; level: string; requirements: Record<string, number>; learning: string[] };
type Gap = { skill: string; current: number; required: number; gap: number; status: string };
type Analysis = { employee: Employee; targetRole: CareerRole; readiness: number; gaps: Gap[]; learningPlan: string[]; aiSummary: string; aiSource: string };
type AccessMode = 'employee' | 'hr';

// This is a fixed fictional identity for the employee-facing demo, not an authenticated user identity.
const DEMO_EMPLOYEE_ID = 5;

async function api<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, { ...options, headers: { 'Content-Type': 'application/json', ...options?.headers } });
  if (!response.ok) { const body = await response.json().catch(() => ({})); throw new Error(body.error ?? 'Could not load career pathway data.'); }
  return response.json() as Promise<T>;
}

export default function CareerPathways() {
  const [mode, setMode] = useState<AccessMode>('employee');
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [roles, setRoles] = useState<CareerRole[]>([]);
  const [employeeId, setEmployeeId] = useState(String(DEMO_EMPLOYEE_ID));
  const [targetRoleId, setTargetRoleId] = useState('engineering-manager');
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState('');

  const runAnalysis = async (associate = employeeId, role = targetRoleId) => {
    setAnalyzing(true); setError('');
    try { setAnalysis(await api<Analysis>('/api/career/analyze', { method: 'POST', body: JSON.stringify({ employeeId: Number(associate), targetRoleId: role }) })); }
    catch (e) { setError(e instanceof Error ? e.message : 'Could not analyze this pathway.'); }
    finally { setAnalyzing(false); }
  };

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setAnalysis(null);
    setError('');
    void (async () => {
      try {
        const roleList = await api<CareerRole[]>('/api/career/roles');
        if (cancelled) return;
        setRoles(roleList);
        let initialEmployee = String(DEMO_EMPLOYEE_ID);
        if (mode === 'hr') {
          const people = await api<Employee[]>('/api/employees');
          if (cancelled) return;
          setEmployees(people);
          initialEmployee = people.some((person) => person.id === DEMO_EMPLOYEE_ID) ? String(DEMO_EMPLOYEE_ID) : String(people[0]?.id ?? '');
        } else {
          // Employee view requests only its own fictional profile; it does not fetch the organization directory.
          const profile = await api<{ employee: Employee }>(`/api/career/profiles/${DEMO_EMPLOYEE_ID}`);
          if (cancelled) return;
          setEmployees([profile.employee]);
          initialEmployee = String(profile.employee.id);
        }
        const initialRole = roleList.some((role) => role.id === 'engineering-manager') ? 'engineering-manager' : roleList[0]?.id ?? '';
        setEmployeeId(initialEmployee);
        setTargetRoleId(initialRole);
        if (initialEmployee && initialRole) await runAnalysis(initialEmployee, initialRole);
      } catch (e) { if (!cancelled) setError(e instanceof Error ? e.message : 'Could not load career data.'); }
      finally { if (!cancelled) setLoading(false); }
    })();
    return () => { cancelled = true; };
  }, [mode]);

  const changeMode = (next: AccessMode) => {
    if (next === mode) return;
    setMode(next);
    setEmployees([]);
    setAnalysis(null);
  };

  if (loading) return <div className="career-loading">Preparing your career workspace…</div>;
  if (!employees.length || !roles.length) return <div className="career-empty panel"><Sparkles size={22} /><h2>No pathway data yet</h2><p>{error || 'Add fictional associate and role data to explore a career pathway.'}</p></div>;

  return <div className="career-module">
    {error && <div className="error-banner" role="alert">{error}</div>}
    <section className="career-access panel" aria-label="Career access view">
      <div className="career-access-copy"><span className="career-access-icon"><Shield size={16} /></span><div><strong>Choose a demo view</strong><p>Employees see their own pathway. HR can explore all demo profiles.</p></div></div>
      <div className="career-access-switch" role="group" aria-label="Demo role">
        <button className={mode === 'employee' ? 'selected' : ''} aria-pressed={mode === 'employee'} onClick={() => changeMode('employee')}><Users size={14} /> My career</button>
        <button className={mode === 'hr' ? 'selected' : ''} aria-pressed={mode === 'hr'} onClick={() => changeMode('hr')}><Users size={14} /> HR team view</button>
      </div>
      <p className="career-demo-tag">Demo-only role switching; real access control requires authenticated identity and server-side authorization.</p>
    </section>
    <section className="career-controls panel">
      {mode === 'hr' ? <label><span>ASSOCIATE</span><select value={employeeId} onChange={(event) => setEmployeeId(event.target.value)}>{employees.map((person) => <option key={person.id} value={person.id}>{person.name} · {person.role}</option>)}</select></label> : <div className="career-own-profile"><span className="eyebrow">YOUR PROFILE</span><strong>{employees[0]?.name}</strong><small>{employees[0]?.role} · {employees[0]?.department}</small></div>}
      <label><span>EXPLORE A ROLE</span><select value={targetRoleId} onChange={(event) => setTargetRoleId(event.target.value)}>{roles.map((role) => <option key={role.id} value={role.id}>{role.title} · {role.level}</option>)}</select></label>
      <button className="button button-primary" onClick={() => void runAnalysis()} disabled={analyzing || !employeeId || !targetRoleId}>{analyzing ? 'Analyzing…' : <>Explore pathway <ArrowRight size={15} /></>}</button>
      {mode === 'hr' && <p className="career-demo-tag">Fictional demo data · HR team view</p>}
    </section>
    {!analysis && !analyzing && <div className="career-empty panel"><Sparkles size={22} /><h2>Ready to explore</h2><p>Choose a target role, then analyze the development pathway.</p></div>}
    {analysis && <>
      <section className="career-hero panel">
        <div className="career-person"><span className="avatar career-avatar">{analysis.employee.initials}</span><div><span className="eyebrow">CURRENT ROLE</span><h2>{analysis.employee.name}</h2><p>{analysis.employee.role} <i>·</i> {analysis.employee.department}</p></div></div>
        <div className="pathway-line" aria-label={`${analysis.employee.role} pathway to ${analysis.targetRole.title}`}><span className="path-node complete"><Check size={15} /></span><span className="path-track"><i /></span><span className="path-node"><ArrowRight size={14} /></span></div>
        <div className="career-target"><span className="eyebrow">TARGET ROLE</span><h2>{analysis.targetRole.title}</h2><p>{analysis.targetRole.department} <i>·</i> {analysis.targetRole.level}</p></div>
        <div className="readiness-ring" style={{ '--readiness': `${analysis.readiness * 3.6}deg` } as React.CSSProperties}><div><strong>{analysis.readiness}%</strong><span>skill match</span></div></div>
      </section>
      <div className="career-grid">
        <section className="panel gap-panel"><div className="career-panel-heading"><div><span className="eyebrow">THE SKILL LANDSCAPE</span><h2>Skills to grow</h2><p>Current skills compared with target role requirements</p></div><span className="gap-count">{analysis.gaps.filter((gap) => gap.gap > 0).length} opportunities</span></div>
          <div className="gap-list">{analysis.gaps.map((gap) => <div className="gap-row" key={gap.skill}><div className="gap-copy"><strong>{gap.skill}</strong><span className={`gap-status ${gap.status.toLowerCase().replace(' ', '-')}`}>{gap.status}</span></div><div className="skill-meter" aria-label={`${gap.skill}: ${gap.current} of ${gap.required}`}><span style={{ width: `${Math.min(100, (gap.current / gap.required) * 100)}%` }} /></div><div className="skill-level">{gap.current}<span> / {gap.required}</span></div></div>)}</div>
          <p className="scale-note">Skill levels are illustrative: 1 = exploring, 4 = advanced.</p>
        </section>
        <aside className="career-side">
          <section className="panel ai-panel"><div className="ai-heading"><span className="ai-icon"><Sparkles size={17} /></span><div><h2>A little perspective</h2><p>{analysis.aiSource === 'custom lite LLM' ? 'AI-assisted summary' : 'Personalized demo insight'}</p></div></div><p className="ai-summary">{analysis.aiSummary}</p><small>This is an illustrative suggestion, not a promise of promotion or a formal assessment.</small></section>
          <section className="panel learning-panel"><div className="career-panel-heading"><div><span className="eyebrow">NEXT STEPS</span><h2>Learning plan</h2></div><BookOpen size={18} /></div><div className="learning-list">{analysis.learningPlan.map((item) => <label key={item}><input type="checkbox" /><span>{item}</span></label>)}</div></section>
        </aside>
      </div>
      <section className="panel pathway-panel"><div className="career-panel-heading"><div><span className="eyebrow">A ROUTE, NOT A PROMISE</span><h2>Possible milestones</h2><p>Example steps to discuss and adapt as your skills grow.</p></div></div><div className="milestone-row"><article className="milestone"><span className="milestone-icon complete"><Check size={15} /></span><strong>Build a foundation</strong><p>Choose one priority skill and start a focused learning activity.</p></article><article className="milestone"><span className="milestone-icon"><BookOpen size={15} /></span><strong>Practice in context</strong><p>Apply your learning to a stretch project or practical exercise.</p></article><article className="milestone"><span className="milestone-icon"><Users size={15} /></span><strong>Reflect and review</strong><p>Ask for feedback and revisit your development goals.</p></article></div></section>
    </>}
  </div>;
}
