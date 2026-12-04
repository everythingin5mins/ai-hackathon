import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, Check, Shield, Sparkles, Users } from 'lucide-react';
import './career.css';
import './career-access.css';

type Employee = { id: number; name: string; role: string; department: string; initials: string };
type CareerRole = { id: string; title: string; department: string; level: string; requirements: Record<string, number>; learning: string[] };
type Gap = { skill: string; current: number; required: number; gap: number; status: string };
type Analysis = { employee: Employee; targetRole: CareerRole; readiness: number; gaps: Gap[]; learningPlan: string[]; aiSummary: string; aiSource: string };
type View = 'employee' | 'hr';
const DEMO_EMPLOYEE_ID = 5;

async function api<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, { ...options, headers: { 'Content-Type': 'application/json', ...options?.headers } });
  if (!response.ok) { const body = await response.json().catch(() => ({})); throw new Error(body.error ?? 'Could not load career pathway data.'); }
  return response.json() as Promise<T>;
}

export default function CareerPathways() {
  const [view, setView] = useState<View>('employee');
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [roles, setRoles] = useState<CareerRole[]>([]);
  const [employeeId, setEmployeeId] = useState(String(DEMO_EMPLOYEE_ID));
  const [targetRoleId, setTargetRoleId] = useState('engineering-manager');
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState('');

  const runAnalysis = async (id = employeeId, roleId = targetRoleId) => {
    setAnalyzing(true); setError('');
    try { setAnalysis(await api<Analysis>('/api/career/analyze', { method: 'POST', body: JSON.stringify({ employeeId: Number(id), targetRoleId: roleId }) })); }
    catch (e) { setAnalysis(null); setError(e instanceof Error ? e.message : 'Could not analyze this pathway.'); }
    finally { setAnalyzing(false); }
  };

  useEffect(() => {
    let active = true;
    setLoading(true); setError(''); setAnalysis(null); setEmployees([]);
    void (async () => {
      try {
        const roleList = await api<CareerRole[]>('/api/career/roles');
        let people: Employee[];
        if (view === 'hr') {
          people = await api<Employee[]>('/api/employees');
        } else {
          // Employee UI loads just the current demo profile; never requests the directory.
          const profile = await api<{ employee: Employee }>(`/api/career/profiles/${DEMO_EMPLOYEE_ID}`);
          people = [profile.employee];
        }
        if (!active) return;
        setRoles(roleList); setEmployees(people);
        const selectedEmployee = people.some((person) => person.id === Number(employeeId)) ? employeeId : String(people[0]?.id ?? '');
        const selectedRole = roleList.some((role) => role.id === targetRoleId) ? targetRoleId : roleList[0]?.id ?? '';
        setEmployeeId(selectedEmployee); setTargetRoleId(selectedRole);
        if (selectedEmployee && selectedRole) await runAnalysis(selectedEmployee, selectedRole);
      } catch (e) { if (active) setError(e instanceof Error ? e.message : 'Could not load career data.'); }
      finally { if (active) setLoading(false); }
    })();
    return () => { active = false; };
  }, [view]);

  if (loading) return <div className="career-loading">Preparing your career workspace…</div>;
  if (error && !employees.length) return <div className="career-empty panel" role="alert"><Sparkles size={22} /><h2>Career profile unavailable</h2><p>{error}</p></div>;
  if (!employees.length || !roles.length) return <div className="career-empty panel"><Sparkles size={22} /><h2>No pathway data yet</h2><p>Add fictional associate and role data to explore a career pathway.</p></div>;

  return <div className="career-module">
    <section className="career-access panel" aria-label="Career view">
      <div className="career-access-copy"><span className="career-access-icon"><Shield size={16} /></span><div><strong>Career workspace</strong><p>{view === 'employee' ? 'My career · showing the signed-in demo associate profile.' : 'HR team view · browse fictional associate profiles.'}</p></div></div>
      <div className="career-access-switch" role="group" aria-label="Demo workspace view">
        <button className={view === 'employee' ? 'selected' : ''} aria-pressed={view === 'employee'} onClick={() => setView('employee')}><Users size={14} /> My career</button>
        <button className={view === 'hr' ? 'selected' : ''} aria-pressed={view === 'hr'} onClick={() => setView('hr')}><Users size={14} /> HR team view</button>
      </div>
      <p className="career-demo-tag">Demo view only. This app has no authentication; the switch does not provide production access control.</p>
    </section>
    <section className="career-controls panel">
      {view === 'hr' ? <label><span>ASSOCIATE</span><select value={employeeId} onChange={(event) => setEmployeeId(event.target.value)}>{employees.map((person) => <option key={person.id} value={person.id}>{person.name} · {person.role}</option>)}</select></label> : <div className="career-own-profile"><span className="eyebrow">MY PROFILE</span><strong>{employees[0].name}</strong><small>{employees[0].role} · {employees[0].department}</small></div>}
      <label><span>EXPLORE A ROLE</span><select value={targetRoleId} onChange={(event) => setTargetRoleId(event.target.value)}>{roles.map((role) => <option key={role.id} value={role.id}>{role.title} · {role.level}</option>)}</select></label>
      <button className="button button-primary" onClick={() => void runAnalysis()} disabled={analyzing}>{analyzing ? 'Analyzing…' : <>Explore pathway <ArrowRight size={15} /></>}</button>
    </section>
    {error && <div className="error-banner" role="alert">{error}</div>}
    {analysis && <>
      <section className="career-hero panel"><div className="career-person"><span className="avatar career-avatar">{analysis.employee.initials}</span><div><span className="eyebrow">CURRENT ROLE</span><h2>{analysis.employee.name}</h2><p>{analysis.employee.role} · {analysis.employee.department}</p></div></div><div className="pathway-line" aria-label={`${analysis.employee.role} to ${analysis.targetRole.title}`}><span className="path-node complete"><Check size={15} /></span><span className="path-track"><i /></span><span className="path-node"><ArrowRight size={14} /></span></div><div className="career-target"><span className="eyebrow">TARGET ROLE</span><h2>{analysis.targetRole.title}</h2><p>{analysis.targetRole.department} · {analysis.targetRole.level}</p></div><div className="readiness-ring" style={{ '--readiness': `${analysis.readiness * 3.6}deg` } as React.CSSProperties}><div><strong>{analysis.readiness}%</strong><span>skill match</span></div></div></section>
      <div className="career-grid"><section className="panel gap-panel"><div className="career-panel-heading"><div><span className="eyebrow">THE SKILL LANDSCAPE</span><h2>Skills to grow</h2><p>Current skills compared with target-role requirements.</p></div><span className="gap-count">{analysis.gaps.filter((gap) => gap.gap > 0).length} opportunities</span></div><div className="gap-list">{analysis.gaps.map((gap) => <div className="gap-row" key={gap.skill}><div className="gap-copy"><strong>{gap.skill}</strong><span className={`gap-status ${gap.status.toLowerCase().replace(' ', '-')}`}>{gap.status}</span></div><div className="skill-meter" aria-label={`${gap.skill}: ${gap.current} of ${gap.required}`}><span style={{ width: `${Math.min(100, gap.current / gap.required * 100)}%` }} /></div><div className="skill-level">{gap.current}<span> / {gap.required}</span></div></div>)}</div><p className="scale-note">Illustrative skill levels: 1 = exploring, 4 = advanced.</p></section>
        <aside className="career-side"><section className="panel ai-panel"><div className="ai-heading"><span className="ai-icon"><Sparkles size={17} /></span><div><h2>A little perspective</h2><p>{analysis.aiSource === 'custom lite LLM' ? 'AI-assisted summary' : 'Personalized demo insight'}</p></div></div><p className="ai-summary">{analysis.aiSummary}</p><small>Illustrative guidance, not a formal assessment or promotion promise.</small></section><section className="panel learning-panel"><div className="career-panel-heading"><div><span className="eyebrow">NEXT STEPS</span><h2>Learning plan</h2></div><BookOpen size={18} /></div><div className="learning-list">{analysis.learningPlan.map((item) => <label key={item}><input type="checkbox" /><span>{item}</span></label>)}</div></section></aside>
      </div>
      <section className="panel pathway-panel"><div className="career-panel-heading"><div><span className="eyebrow">A ROUTE, NOT A PROMISE</span><h2>Possible milestones</h2><p>Example steps to adapt as your skills grow.</p></div></div><div className="milestone-row"><article className="milestone"><span className="milestone-icon complete"><Check size={15} /></span><strong>Build a foundation</strong><p>Choose a priority skill and start a focused learning activity.</p></article><article className="milestone"><span className="milestone-icon"><BookOpen size={15} /></span><strong>Practice in context</strong><p>Apply learning to a stretch project or practical exercise.</p></article><article className="milestone"><span className="milestone-icon"><Users size={15} /></span><strong>Reflect and review</strong><p>Ask for feedback and revisit your development goals.</p></article></div></section>
    </>}
  </div>;
}
