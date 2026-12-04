import { useEffect, useMemo, useState } from 'react';
import { ArrowDownToLine, ArrowRight, BookOpen, Check, CircleUserRound, Flag, Sparkles, Target } from 'lucide-react';
import './career.css';

type Employee = { id: number; name: string; role: string; department: string; initials: string };
type CareerRole = { id: string; title: string; department: string; level: string; requirements: Record<string, number>; learning: string[] };
type Gap = { skill: string; current: number; required: number; gap: number; status: string };
type Analysis = { employee: Employee; targetRole: CareerRole; readiness: number; gaps: Gap[]; learningPlan: string[]; aiSummary: string; aiSource: string };

async function api<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, { ...options, headers: { 'Content-Type': 'application/json', ...options?.headers } });
  if (!response.ok) { const body = await response.json().catch(() => ({})); throw new Error(body.error ?? 'Could not load career pathway data.'); }
  return response.json() as Promise<T>;
}

export default function CareerPathways() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [roles, setRoles] = useState<CareerRole[]>([]);
  const [employeeId, setEmployeeId] = useState('5');
  const [targetRoleId, setTargetRoleId] = useState('engineering-manager');
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState('');
  const [savedPlan, setSavedPlan] = useState(false);
  const [progress, setProgress] = useState<number[]>([]);

  const runAnalysis = async (associate = employeeId, role = targetRoleId) => {
    setAnalyzing(true); setError(''); setSavedPlan(false); setProgress([]);
    try {
      setAnalysis(await api<Analysis>('/api/career/analyze', { method: 'POST', body: JSON.stringify({ employeeId: Number(associate), targetRoleId: role }) }));
    } catch (e) { setError(e instanceof Error ? e.message : 'Could not analyze this pathway.'); }
    finally { setAnalyzing(false); }
  };

  useEffect(() => {
    void (async () => {
      try {
        const [people, roleList] = await Promise.all([api<Employee[]>('/api/employees'), api<CareerRole[]>('/api/career/roles')]);
        setEmployees(people); setRoles(roleList);
        const initialEmployee = people.some((person) => person.id === 5) ? '5' : String(people[0]?.id ?? '');
        const initialRole = roleList.some((role) => role.id === 'engineering-manager') ? 'engineering-manager' : roleList[0]?.id ?? '';
        setEmployeeId(initialEmployee); setTargetRoleId(initialRole);
        if (initialEmployee && initialRole) await runAnalysis(initialEmployee, initialRole);
      } catch (e) { setError(e instanceof Error ? e.message : 'Could not load career data.'); }
      finally { setLoading(false); }
    })();
  }, []);

  const focusGaps = useMemo(() => analysis?.gaps.filter((gap) => gap.gap > 0).slice(0, 3) ?? [], [analysis]);

  const toggleProgress = (index: number) => {
    setProgress((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index]);
  };

  const exportPlan = () => {
    if (!analysis) return;
    const lines = [
      `Career Plan: ${analysis.employee.name}`,
      `Current role: ${analysis.employee.role}`,
      `Target role: ${analysis.targetRole.title}`,
      `Skill match: ${analysis.readiness}%`,
      '', 'Skill gaps:',
      ...analysis.gaps.map((gap) => `- ${gap.skill}: ${gap.current}/${gap.required} (${gap.status})`),
      '', 'Learning plan:',
      ...analysis.learningPlan.map((course, index) => `- ${index + 1}. ${course}`),
      '', 'AI perspective:', analysis.aiSummary,
    ];
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/plain' }));
    link.download = `${analysis.employee.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-career-plan.txt`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  if (loading) return <div className="career-loading">Preparing your personalized career workspace…</div>;
  if (!employees.length || !roles.length) return <div className="career-empty panel"><Sparkles size={22} /><h2>No pathway data yet</h2><p>Career data is unavailable. Add fictional associate and role data to continue.</p></div>;

  return <div className="career-module">
    {error && <div class="error-banner" role="alert">{error}</div>}

    <section className="employee-path-header panel">
      <div className="employee-path-title"><span className="employee-path-icon"><CircleUserRound size={20} /></span><div><span className="eyebrow">MY CAREER</span><h2>Explore your next move</h2></div></div>
      <div className="employee-path-actions">
        <button className="button button-secondary" onClick={() => setSavedPlan((value) => !value)} disabled={!analysis}>{savedPlan ? <><Check size={15} /> Plan saved</> : 'Save career plan'}</button>
        <button className="button button-primary" onClick={exportPlan} disabled={!analysis}><ArrowDownToLine size={15} /> Export plan</button>
      </div>
    </section>

    <section className="career-controls panel">
      <label><span>YOUR PROFILE</span><select value={employeeId} onChange={(event) => setEmployeeId(event.target.value)}>{employees.map((person) => <option key={person.id} value={person.id}>{person.name}</option>)}</select></label>
      <label><span>I'M EXPLORING</span><select value={targetRoleId} onChange={(event) => setTargetRoleId(event.target.value)}>{roles.map((role) => <option key={role.id} value={role.id}>{role.title}</option>)}</select></label>
      <button className="button button-primary" onClick={() => void runAnalysis()} disabled={analyzing || !employeeId || !targetRoleId}>{analyzing ? 'Updating…' : <>Update my pathway <ArrowRight size={16} /></>}</button>
      <p className="career-demo-tag">Personalized from fictional skills and learning history</p>
    </section>

    {!analysis && !analyzing && <div className="career-empty panel"><Target size={22} /><h2>Choose a destination</h2><p>Select a target role to see skills, milestones, and your next learning step.</p></div>}

    {analysis && <>
      <section className="career-hero panel">
        <div className="career-person"><span className="avatar career-avatar">{analysis.employee.initials}</span><div><span className="eyebrow">YOUR CURRENT ROLE</span><h2>{analysis.employee.role}</h2><p>{analysis.employee.department}</p></div></div>
        <div className="pathway-line" aria-label={`${analysis.employee.role} pathway to ${analysis.targetRole.title}`}><span className="path-node complete"><Check size={15} /></span><span className="path-track"><i /></span><span className="path-node target"><ArrowRight size={15} /></span></div>
        <div className="career-target"><span className="eyebrow">DESTINATION</span><h2>{analysis.targetRole.title}</h2><p>{analysis.targetRole.department} <i>·</i> {analysis.targetRole.level}</p></div>
        <div className="readiness-ring" style={{ '--readiness': `${analysis.readiness * 3.6}deg` } as React.CSSProperties}><div><strong>{analysis.readiness}%</strong><span>role readiness</span></div></div>
      </section>

      <div className="career-grid">
        <section className="panel gap-panel">
          <div className="career-panel-heading"><div><span className="eyebrow">YOUR SKILL GAP</span><h2>Where to focus</h2><p>Compare your current capability with this role.</p></div><span className="gap-count">{analysis.gaps.filter((gap) => gap.gap > 0).length} to grow</span></div>
          <div className="gap-list">{analysis.gaps.map((gap) => <div className="gap-row" key={gap.skill}><div className="gap-copy"><strong>{gap.skill}</strong><span className={`gap-status ${gap.gap === 0 ? 'ready' : gap.gap === 1 ? 'developing' : 'growth'}`}>{gap.status}</span></div><div className="skill-meter" role="img" aria-label={`${gap.skill}: level ${gap.current} of ${gap.required}`}><span style={{ width: `${Math.min(100, (gap.current / 4) * 100)}%` }} /></div><div className="skill-level"><b>{gap.current}</b><span> / {gap.required}</span></div></div>)}</div>
          {focusGaps.length > 0 && <div className="focus-summary"><Sparkles size={15} /><span><strong>Recommended focus:</strong> {focusGaps.map((gap) => gap.skill).join(', ')}</span></div>}
        </section>

        <aside className="career-side">
          <section className="panel ai-panel"><div className="ai-heading"><span class="ai-icon"><Sparkles size={17} /></span><div><h2>Your career insight</h2><p>{analysis.aiSource === 'custom lite LLM' ? 'Personalized by connected AI' : 'Personalized demo insight'}</p></div></div><p className="ai-summary">{analysis.aiSummary}</p><small>AI guidance supports your choices and is not an employment decision.</small></section>

          <section className="panel learning-panel"><div className="career-panel-heading"><div><span className="eyebrow">NEXT STEPS</span><h2>My learning plan</h2></div><BookOpen size={18} /></div><div className="learning-list">{analysis.learningPlan.map((course, index) => <label key={course}><input type="checkbox" checked={progress.includes(index)} onChange={() => toggleProgress(index)} /><span className="learning-number">{progress.includes(index) ? <Check size={12} /> : index + 1}</span><div><strong>{course}</strong><small>{progress.includes(index) ? 'Completed' : index === 0 ? 'Start here' : 'Explore when ready'}</small></div></label>)}</div><div className="learning-progress"><span style={{ width: `${analysis.learningPlan.length ? (progress.length / analysis.learningPlan.length) * 100 : 0}%` }} /></div></section>
        </aside>
      </div>

      <section className="panel pathway-panel"><div className="career-panel-heading"><div><span className="eyebrow">A POSSIBLE JOURNEY</span><h2>Milestones to explore</h2><p>Adapt these steps to your interests, strengths, and opportunities.</p></div><Flag size={18} /></div><div className="milestone-row"><div className="milestone"><span className="milestone-icon complete"><Check size={15} /></span><small>BUILD ON</small><strong>Your current strengths</strong><p>Use what you already do well.</p></div><div className="milestone"><span className="milestone-icon"><Target size={15} /></span><small>GAIN EXPERIENCE</small><strong>Stretch project</strong><p>Practice one focus skill in context.</p></div><div className="milestone"><span className="milestone-icon"><ArrowRight size={15} /></span><small>EXPLORE NEXT</small><strong>{analysis.targetRole.title}</strong><p>Revisit this pathway as you grow.</p></div></div></section>
    </>}
  </div>;
}
