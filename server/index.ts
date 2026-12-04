import cors from 'cors';
import express from 'express';

const app = express();
const port = Number(process.env.PORT ?? 3001);
app.use(cors());
app.use(express.json({ limit: '32kb' }));

interface Employee {
  id: number; name: string; role: string; department: string; location: string; email: string;
  status: 'Active' | 'On leave'; initials: string;
}
interface LeaveRequest { id: number; name: string; type: string; dates: string; days: number; status: 'Pending' | 'Approved' | 'Declined' }
interface CareerProfile { employeeId: number; currentRole: string; aspiration: string; skills: Record<string, number>; learningHistory: string[] }
interface CareerRole { id: string; title: string; department: string; level: string; requirements: Record<string, number>; learning: string[] }

let employees: Employee[] = [
  { id: 1, name: 'Olivia Rhye', role: 'Product Designer', department: 'Design', location: 'San Francisco', email: 'olivia@example.com', status: 'Active', initials: 'OR' },
  { id: 2, name: 'Phoenix Baker', role: 'Engineering Lead', department: 'Engineering', location: 'New York', email: 'phoenix@example.com', status: 'Active', initials: 'PB' },
  { id: 3, name: 'Lana Steiner', role: 'People Partner', department: 'People', location: 'Remote', email: 'lana@example.com', status: 'Active', initials: 'LS' },
  { id: 4, name: 'Demi Wilkinson', role: 'Marketing Manager', department: 'Marketing', location: 'Austin', email: 'demi@example.com', status: 'On leave', initials: 'DW' },
  { id: 5, name: 'Candice Wu', role: 'Frontend Developer', department: 'Engineering', location: 'Seattle', email: 'candice@example.com', status: 'Active', initials: 'CW' },
  { id: 6, name: 'Natali Craig', role: 'Customer Success', department: 'Operations', location: 'Chicago', email: 'natali@example.com', status: 'Active', initials: 'NC' },
];
let leaveRequests: LeaveRequest[] = [
  { id: 1, name: 'Demi Wilkinson', type: 'Annual leave', dates: 'Dec 12 – Dec 16', days: 5, status: 'Pending' },
  { id: 2, name: 'Candice Wu', type: 'Personal day', dates: 'Dec 18', days: 1, status: 'Pending' },
  { id: 3, name: 'Phoenix Baker', type: 'Annual leave', dates: 'Dec 22 – Dec 24', days: 3, status: 'Approved' },
];

const careerRoles: CareerRole[] = [
  { id: 'frontend', title: 'Frontend Developer', department: 'Engineering', level: 'Intermediate', requirements: { React: 4, TypeScript: 4, 'UI Systems': 3, Testing: 3, Accessibility: 3 }, learning: ['Advanced React Patterns', 'Accessibility Essentials', 'Frontend Testing'] },
  { id: 'product-designer', title: 'Product Designer', department: 'Design', level: 'Intermediate', requirements: { 'UX Research': 4, Prototyping: 4, 'Design Systems': 4, 'Product Strategy': 3, 'Data Storytelling': 3 }, learning: ['Design Systems Fundamentals', 'Product Strategy', 'Research to Insight'] },
  { id: 'product-manager', title: 'Product Manager', department: 'Product', level: 'Advanced', requirements: { 'Product Strategy': 4, Roadmapping: 4, 'User Research': 3, 'Data Analysis': 3, 'Stakeholder Management': 4 }, learning: ['Product Discovery', 'Evidence-based Roadmapping', 'Executive Communication'] },
  { id: 'engineering-manager', title: 'Engineering Manager', department: 'Engineering', level: 'Senior', requirements: { 'People Leadership': 4, 'Technical Strategy': 4, 'Delivery Planning': 4, Mentoring: 3, 'Stakeholder Management': 3 }, learning: ['Coaching for Growth', 'Technical Strategy', 'Leading High-performing Teams'] },
];
const careerProfiles: CareerProfile[] = [
  { employeeId: 5, currentRole: 'Frontend Developer', aspiration: 'Engineering Manager', skills: { React: 4, TypeScript: 4, 'UI Systems': 4, Testing: 3, Accessibility: 2, 'People Leadership': 2, 'Technical Strategy': 3, Mentoring: 2, 'Stakeholder Management': 2, 'Delivery Planning': 2 }, learningHistory: ['Advanced React Patterns', 'Frontend Testing'] },
  { employeeId: 1, currentRole: 'Product Designer', aspiration: 'Product Manager', skills: { 'UX Research': 4, Prototyping: 4, 'Design Systems': 4, 'Product Strategy': 3, 'Data Storytelling': 3, Roadmapping: 2, 'Data Analysis': 2, 'User Research': 3, 'Stakeholder Management': 2 }, learningHistory: ['Design Systems Fundamentals'] },
];

app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.get('/api/employees', (_req, res) => res.json(employees));
app.post('/api/employees', (req, res) => {
  const { name, role, department, location, email } = req.body ?? {};
  if (![name, role, department, location, email].every((value) => typeof value === 'string' && value.trim().length > 0)) return res.status(400).json({ error: 'Please provide a name, role, department, location, and email.' });
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) return res.status(400).json({ error: 'Enter a valid email address.' });
  const fullName = name.trim();
  const employee: Employee = { id: Date.now(), name: fullName, role: role.trim(), department: department.trim(), location: location.trim(), email: email.trim(), status: 'Active', initials: fullName.split(/\s+/).slice(0, 2).map((part: string) => part[0]?.toUpperCase()).join('') };
  employees = [employee, ...employees];
  return res.status(201).json(employee);
});
app.get('/api/leave', (_req, res) => res.json(leaveRequests));
app.patch('/api/leave/:id', (req, res) => {
  const status = req.body?.status;
  if (status !== 'Approved' && status !== 'Declined') return res.status(400).json({ error: 'Status must be Approved or Declined.' });
  const request = leaveRequests.find((item) => item.id === Number(req.params.id));
  if (!request) return res.status(404).json({ error: 'Leave request not found.' });
  request.status = status;
  return res.json(request);
});

app.get('/api/career/roles', (_req, res) => res.json(careerRoles));
app.get('/api/career/profiles/:employeeId', (req, res) => {
  const employeeId = Number(req.params.employeeId);
  const employee = employees.find((item) => item.id === employeeId);
  if (!employee) return res.status(404).json({ error: 'Associate not found.' });
  const profile = careerProfiles.find((item) => item.employeeId === employeeId) ?? { employeeId, currentRole: employee.role, aspiration: '', skills: {}, learningHistory: [] };
  return res.json({ employee, profile });
});

app.post('/api/career/analyze', async (req, res) => {
  const employeeId = Number(req.body?.employeeId);
  const targetRoleId = typeof req.body?.targetRoleId === 'string' ? req.body.targetRoleId.trim() : '';
  if (!Number.isInteger(employeeId) || !targetRoleId) return res.status(400).json({ error: 'Associate and target role are required.' });
  const employee = employees.find((item) => item.id === employeeId);
  const profile = careerProfiles.find((item) => item.employeeId === employeeId);
  const targetRole = careerRoles.find((role) => role.id === targetRoleId);
  if (!employee || !targetRole) return res.status(404).json({ error: 'Associate or target role not found.' });

  const skills = profile?.skills ?? {};
  const gaps = Object.entries(targetRole.requirements).map(([skill, required]) => {
    const current = skills[skill] ?? 1;
    const gap = Math.max(0, required - current);
    return { skill, current, required, gap, status: gap === 0 ? 'Ready' : gap === 1 ? 'Developing' : 'Needs growth' };
  });
  const totalRequired = Object.values(targetRole.requirements).reduce((sum, value) => sum + value, 0);
  const totalCurrent = gaps.reduce((sum, item) => sum + Math.min(item.current, item.required), 0);
  const readiness = Math.round((totalCurrent / totalRequired) * 100);
  const focusSkills = gaps.filter((item) => item.gap > 0).sort((a, b) => b.gap - a.gap).slice(0, 3).map((item) => item.skill);
  let aiSummary = `Your profile is ${readiness}% aligned with ${targetRole.title}. ${focusSkills.length ? `Consider building ${focusSkills.join(', ')} through focused practice and a stretch project.` : 'Your listed skills meet the current role profile.'}`;
  let aiSource: 'demo fallback' | 'custom lite LLM' = 'demo fallback';

  // Optional adapter contract for a custom lite LLM. Scores remain deterministic; only the explanation is model-generated.
  const llmEndpoint = process.env.CAREER_LLM_ENDPOINT;
  if (llmEndpoint) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);
      const llmResponse = await fetch(llmEndpoint, {
        method: 'POST', signal: controller.signal,
        headers: { 'Content-Type': 'application/json', ...(process.env.CAREER_LLM_API_KEY ? { Authorization: `Bearer ${process.env.CAREER_LLM_API_KEY}` } : {}) },
        body: JSON.stringify({ task: 'career-pathway-summary', input: { currentRole: profile?.currentRole ?? employee.role, aspiration: profile?.aspiration ?? '', targetRole: targetRole.title, readiness, gaps: gaps.map(({ skill, current, required, gap }) => ({ skill, current, required, gap })), learning: targetRole.learning } }),
      });
      clearTimeout(timeout);
      if (llmResponse.ok) {
        const result: unknown = await llmResponse.json();
        if (result && typeof result === 'object' && 'summary' in result && typeof result.summary === 'string' && result.summary.trim().length > 0 && result.summary.length <= 1000) {
          aiSummary = result.summary.trim(); aiSource = 'custom lite LLM';
        }
      }
    } catch { /* The deterministic demo explanation remains available if the optional model is unavailable. */ }
  }
  return res.json({ employee, targetRole, readiness, gaps, learningPlan: targetRole.learning, aiSummary, aiSource });
});

app.listen(port, () => console.log(`HR demo API listening on http://localhost:${port}`));
