import cors from 'cors';
import express from 'express';

const app = express();
const port = Number(process.env.PORT ?? 3001);
app.use(cors());
app.use(express.json({ limit: '32kb' }));

interface Employee {
  id: number;
  name: string;
  role: string;
  department: string;
  location: string;
  email: string;
  status: 'Active' | 'On leave';
  initials: string;
}
interface LeaveRequest {
  id: number;
  name: string;
  type: string;
  dates: string;
  days: number;
  status: 'Pending' | 'Approved' | 'Declined';
}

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

app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.get('/api/employees', (_req, res) => res.json(employees));
app.post('/api/employees', (req, res) => {
  const { name, role, department, location, email } = req.body ?? {};
  if (![name, role, department, location, email].every((value) => typeof value === 'string' && value.trim().length > 0)) {
    return res.status(400).json({ error: 'Please provide a name, role, department, location, and email.' });
  }
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) return res.status(400).json({ error: 'Enter a valid email address.' });
  const fullName = name.trim();
  const employee: Employee = {
    id: Date.now(), name: fullName, role: role.trim(), department: department.trim(), location: location.trim(), email: email.trim(), status: 'Active',
    initials: fullName.split(/\s+/).slice(0, 2).map((part: string) => part[0]?.toUpperCase()).join(''),
  };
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

app.listen(port, () => console.log(`HR demo API listening on http://localhost:${port}`));
