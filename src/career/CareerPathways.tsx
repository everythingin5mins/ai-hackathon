import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Check, Sparkles, Users } from 'lucide-react';
import './career.css';

type Employee = { id: number; name: string; role: string; department: string; initials: string };
type CareerRole = { id: string; title: string; department: string; level: string; requirements: Record<string, number>; learning: string[] };
type Gap = { skill: string; current: number; required: number; gap: number; status: string };
type Analysis = { employee: Employee; targetRole: CareerRole; readiness: number; gaps: Gap[]; learningPlan: string[]; aiSummary: string; aiSource: string };

async function api<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, { ...options, headers: { 'Content-Type': 'application/json', ...options?.headers } });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error ?? 'Could not load career pathway data.');
  }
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
  const [completedLearning, setCompletedLearning] = useState<string[]>([]);

  const runAnalysis = async (associate = employeeId, role = targetRoleId) => {
    setAnalyzing(true);
    setError('');
    setCompletedLearning([]);
    try {
      setAnalysis(await api<Analysis>('/api/career/analyze', {
        method: 'POST',
        body: JSON.stringify({ employeeId: Number(associate), targetRoleId: role }),
      }));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not analyze this pathway.');
    } finally {
      setAnalyzing(false);
    }
  };

  useEffect(() => {
    void (async () => {
      try {
        const [people, roleList] = await Promise.all([
          api<Employee[]>('/api/employees'),
          api<CareerRole[]>('/api/career/roles'),
        ]);
        setEmployees(people);
        setRoles(roleList);

        const initialEmployee = people.some((person) => person.id === 5)
          ? '5'
          : String(people[0]?.id ?? '');
        const initialRole = roleList.some((role) => role.id === 'engineering-manager')
          ? 'engineering-manager'
          : roleList[0]?.id ?? '';
        setEmployeeId(initialEmployee);
        setTargetRoleId(initialRole);
        if (initialEmployee && initialRole) await runAnalysis(initialEmployee, initialRole);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Could not load career data.');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const selectedEmployee = employees.find((person) => String(person.id) === employeeId);
  const selectedRole = roles.find((role) => role.id === targetRoleId);
  const gapsToGrow = useMemo(
    () => analysis?.gaps.filter((gap) => gap.gap > 0) ?? [],
    [analysis],
  );

  const toggleLearning = (course: string) => {
    setCompletedLearning((current) =>
      current.includes(course)
        ? current.filter((item) => item !== course)
        : [...current, course],
    );
  };

  if (loading) {
    return (
      <div className="career-loading panel" role="status" aria-live="polite">
        <span className="career-loading-icon"><Sparkles size={20} /></span>
        <h2>Preparing your career workspace</h2>
        <p>Loading associates and roles…</p>
      </div>
    );
  }

  if (!employees.length || !roles.length) {
    return (
      <div className="career-empty panel">
        <Sparkles size={22} />
        <h2>No pathway data yet</h2>
        <p>Add fictional associate and role data to explore a career pathway.</p>
      </div>
    );
  }

  return (
    <div className="career-module">
      {error && (
        <div className="error-banner" role="alert">
          {error}
        </div>
      )}

      <section className="career-controls panel" aria-label="Choose a career pathway">
        <div className="career-control-heading">
          <span className="eyebrow">EXPLORE A PATHWAY</span>
          <h2>Choose your next direction</h2>
        </div>
        <label>
          <span>ASSOCIATE</span>
          <select value={employeeId} onChange={(event) => setEmployeeId(event.target.value)}>
            {employees.map((person) => (
              <option key={person.id} value={person.id}>{person.name}</option>
            ))}
          </select>
        </label>
        <label>
          <span>EXPLORE A ROLE</span>
          <select value={targetRoleId} onChange={(event) => setTargetRoleId(event.target.value)}>
            {roles.map((role) => (
              <option key={role.id} value={role.id}>{role.title}</option>
            ))}
          </select>
        </label>
        <button
          className="button button-primary career-explore-button"
          onClick={() => void runAnalysis()}
          disabled={analyzing || !employeeId || !targetRoleId}
        >
          {analyzing ? 'Analyzing…' : <>Explore pathway <ArrowRight size={16} /></>}
        </button>
        <p className="career-selection-summary">
          {selectedEmployee?.name} · Current: {selectedEmployee?.role}<br />
          Destination: {selectedRole?.title}
        </p>
      </section>

      {!analysis && !analyzing && (
        <div className="career-empty panel">
          <Sparkles size={22} />
          <h2>Ready to explore</h2>
          <p>Choose an associate and target role, then analyze their development pathway.</p>
        </div>
      )}

      {analyzing && !analysis && (
        <div className="career-loading panel" role="status" aria-live="polite">
          <span className="career-loading-icon"><Sparkles size={20} /></span>
          <h2>Comparing skills</h2>
          <p>Building a practical view of this pathway…</p>
        </div>
      )}

      {analysis && (
        <>
          <section className="career-hero panel" aria-label="Career pathway overview">
            <div className="career-person">
              <span className="avatar career-avatar">{analysis.employee.initials}</span>
              <div>
                <span className="eyebrow">CURRENT ROLE</span>
                <h2>{analysis.employee.name}</h2>
                <p>{analysis.employee.role} <i>·</i> {analysis.employee.department}</p>
              </div>
            </div>

            <div className="pathway-line" aria-label={`${analysis.employee.role} pathway to ${analysis.targetRole.title}`}>
              <span className="path-node complete"><Check size={15} /></span>
              <span className="path-track"><i /></span>
              <span className="path-node target"><ArrowRight size={15} /></span>
            </div>

            <div className="career-target">
              <span className="eyebrow">TARGET ROLE</span>
              <h2>{analysis.targetRole.title}</h2>
              <p>{analysis.targetRole.department} <i>·</i> {analysis.targetRole.level}</p>
            </div>

            <div className="readiness-ring" style={{ '--readiness': `${analysis.readiness * 3.6}deg` } as React.CSSProperties} role="img" aria-label={`${analysis.readiness}% skill match`}>
              <div>
                <strong>{analysis.readiness}%</strong>
                <span>skill match</span>
              </div>
            </div>
          </section>

          <div className="career-grid">
            <section className="panel gap-panel">
              <div className="career-panel-heading">
                <div>
                  <span className="eyebrow">THE SKILL LANDSCAPE</span>
                  <h2>Skills to grow</h2>
                  <p>Compare role requirements with the associate’s profile.</p>
                </div>
                <span className="gap-count">
                  {gapsToGrow.length} {gapsToGrow.length === 1 ? 'skill' : 'skills'} to develop
                </span>
              </div>

              <div className="gap-list">
                {analysis.gaps.map((gap) => (
                  <div className="gap-row" key={gap.skill}>
                    <div className="gap-copy">
                      <strong>{gap.skill}</strong>
                      <span className={`gap-status ${gap.gap === 0 ? 'ready' : gap.gap === 1 ? 'developing' : 'growth'}`}>
                        {gap.status}
                      </span>
                    </div>
                    <div className="skill-meter" role="progressbar" aria-valuemin={0} aria-valuemax={4} aria-valuenow={gap.current} aria-label={`${gap.skill}: level ${gap.current} of ${gap.required}`}>
                      <span style={{ width: `${Math.min(100, (gap.current / 4) * 100)}%` }} />
                    </div>
                    <div className="skill-level"><b>{gap.current}</b><span> / {gap.required}</span></div>
                  </div>
                ))}
              </div>
              <p className="scale-note">Skill levels are illustrative: 1 = exploring, 4 = advanced.</p>
            </section>

            <aside className="career-side">
              <section className="panel ai-panel">
                <div className="ai-heading">
                  <span className="ai-icon"><Sparkles size={17} /></span>
                  <div>
                    <h2>What stands out</h2>
                    <p>{analysis.aiSource === 'custom lite LLM' ? 'Personalized with Lite LLM' : 'Personalized demo insight'}</p>
                  </div>
                </div>
                <p className="ai-summary">{analysis.aiSummary}</p>
                <small>AI text is guidance for exploration, not an employment decision.</small>
              </section>

              <section className="panel learning-panel">
                <div className="career-panel-heading">
                  <div>
                    <span className="eyebrow">NEXT STEPS</span>
                    <h2>Learning plan</h2>
                  </div>
                  <BookOpen size={18} />
                </div>
                {analysis.learningPlan.length ? (
                  <div className="learning-list">
                    {analysis.learningPlan.map((course, index) => {
                      const completed = completedLearning.includes(course);
                      return (
                        <label key={course}>
                          <input
                            type="checkbox"
                            checked={completed}
                            onChange={() => toggleLearning(course)}
                          />
                          <span className="learning-number">{index + 1}</span>
                          <div>
                            <strong className={completed ? 'learning-complete' : ''}>{course}</strong>
                            <small>{index === 0 ? 'A good place to start' : 'Explore when ready'}</small>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                ) : (
                  <p className="scale-note">No learning items were suggested for this role.</p>
                )}
              </section>
            </aside>
          </div>

          <section className="panel pathway-panel">
            <div className="career-panel-heading">
              <div>
                <span className="eyebrow">A ROUTE, NOT A PROMISE</span>
                <h2>Possible milestones</h2>
                <p>Example steps to discuss and tailor together.</p>
              </div>
            </div>
            <div className="milestone-row">
              <div className="milestone">
                <span className="milestone-icon complete"><Check size={15} /></span>
                <small>NOW</small>
                <strong>{analysis.employee.role}</strong>
                <p>Build on current strengths</p>
              </div>
              <div className="milestone">
                <span className="milestone-icon"><Users size={15} /></span>
                <small>GROW THROUGH</small>
                <strong>Stretch project</strong>
                <p>Practice priority skills with support</p>
              </div>
              <div className="milestone">
                <span className="milestone-icon"><ArrowRight size={15} /></span>
                <small>EXPLORE</small>
                <strong>{analysis.targetRole.title}</strong>
                <p>Revisit goals as experience grows</p>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
