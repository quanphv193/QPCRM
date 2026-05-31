import type { Employee, EmployeeLevel, EmployeeRole } from '../types';

// ─── Factory ─────────────────────────────────────────────────────────────────

type Row = [
  number,           // seq number
  string,           // firstName
  string,           // lastName
  string,           // position
  EmployeeLevel,    // level
  string,           // divisionCode
  string,           // departmentCode
  string | undefined, // managerEmployeeCode
  EmployeeRole,     // role
  string,           // startDate
  ('Active' | 'On Leave' | 'Inactive')?  // status (default Active)
];

function mkHO(r: Row): Employee {
  const [num, fName, lName, pos, level, div, dept, mgr, role, start, status = 'Active'] = r;
  const code = `EMP-HO-${String(num).padStart(3, '0')}`;
  return {
    id: `ho-${num}`,
    employeeCode: code,
    firstName: fName, lastName: lName, fullName: `${lName} ${fName}`,
    email: `${code.toLowerCase().replace(/-/g, '.')}@qpcrm.com`,
    phone: `+84-901-${String(num).padStart(3, '0')}-${100 + (num % 900)}`,
    position: pos, title: pos.split(' ').map(w => w[0]).join('').toUpperCase(),
    level, branchCode: 'HO', divisionCode: div, departmentCode: dept,
    managerEmployeeCode: mgr, employmentType: 'Full-time',
    employmentStatus: status, startDate: start, workLocation: 'HO - Hanoi', role,
  };
}

function mkCS1(r: Row): Employee {
  const [num, fName, lName, pos, level, div, dept, mgr, role, start, status = 'Active'] = r;
  const code = `EMP-CS1-${String(num).padStart(3, '0')}`;
  return {
    id: `cs1-${num}`,
    employeeCode: code,
    firstName: fName, lastName: lName, fullName: `${lName} ${fName}`,
    email: `${code.toLowerCase().replace(/-/g, '.')}@qpcrm.com`,
    phone: `+84-902-${String(num).padStart(3, '0')}-${200 + (num % 800)}`,
    position: pos, title: pos.split(' ').map(w => w[0]).join('').toUpperCase(),
    level, branchCode: 'CS1', divisionCode: div, departmentCode: dept,
    managerEmployeeCode: mgr, employmentType: 'Full-time',
    employmentStatus: status, startDate: start, workLocation: 'CS1 - Ho Chi Minh City', role,
  };
}

function mkCS2(r: Row): Employee {
  const [num, fName, lName, pos, level, div, dept, mgr, role, start, status = 'Active'] = r;
  const code = `EMP-CS2-${String(num).padStart(3, '0')}`;
  return {
    id: `cs2-${num}`,
    employeeCode: code,
    firstName: fName, lastName: lName, fullName: `${lName} ${fName}`,
    email: `${code.toLowerCase().replace(/-/g, '.')}@qpcrm.com`,
    phone: `+84-903-${String(num).padStart(3, '0')}-${300 + (num % 700)}`,
    position: pos, title: pos.split(' ').map(w => w[0]).join('').toUpperCase(),
    level, branchCode: 'CS2', divisionCode: div, departmentCode: dept,
    managerEmployeeCode: mgr, employmentType: 'Full-time',
    employmentStatus: status, startDate: start, workLocation: 'CS2 - Da Nang', role,
  };
}

// ─── HO Employees (200) ──────────────────────────────────────────────────────
// DEPT-EXEC / DIV-EXEC: 001–020

const hoExecRows: Row[] = [
  [1,  'Van An',     'Nguyen', 'Chief Executive Officer',            'C-Level',   'DIV-EXEC', 'DEPT-EXEC', undefined,      'ceo',       '2018-01-15'],
  [2,  'Thanh Dat',  'Tran',   'Chief Financial Officer',            'C-Level',   'DIV-EXEC', 'DEPT-EXEC', 'EMP-HO-001',   'cfo',       '2018-03-01'],
  [3,  'Viet Anh',   'Le',     'Chief Operating Officer',            'C-Level',   'DIV-EXEC', 'DEPT-EXEC', 'EMP-HO-001',   'coo',       '2018-03-01'],
  [4,  'Thi Mai',    'Pham',   'Chief Marketing Officer',            'C-Level',   'DIV-EXEC', 'DEPT-EXEC', 'EMP-HO-001',   'director',  '2018-06-01'],
  [5,  'Thi Lan',    'Hoang',  'Chief Human Resources Officer',      'C-Level',   'DIV-EXEC', 'DEPT-EXEC', 'EMP-HO-001',   'director',  '2018-06-01'],
  [6,  'Quoc Bao',   'Phan',   'Chief Technology Officer',           'C-Level',   'DIV-EXEC', 'DEPT-EXEC', 'EMP-HO-001',   'director',  '2019-01-10'],
  [7,  'Huu Long',   'Vu',     'General Counsel',                    'C-Level',   'DIV-EXEC', 'DEPT-EXEC', 'EMP-HO-001',   'director',  '2019-02-01'],
  [8,  'Thi Hoa',    'Dang',   'VP of Strategy',                     'Director',  'DIV-EXEC', 'DEPT-EXEC', 'EMP-HO-001',   'director',  '2019-04-01'],
  [9,  'Manh Hung',  'Bui',    'VP of Corporate Affairs',            'Director',  'DIV-EXEC', 'DEPT-EXEC', 'EMP-HO-001',   'director',  '2019-04-01'],
  [10, 'Thi Thu',    'Do',     'Senior Medical Advisor',             'Director',  'DIV-EXEC', 'DEPT-EXEC', 'EMP-HO-003',   'director',  '2019-07-01'],
  [11, 'Van Tuan',   'Ho',     'Head of Internal Audit',             'Manager',   'DIV-EXEC', 'DEPT-EXEC', 'EMP-HO-002',   'manager',   '2020-01-05'],
  [12, 'Thi Huong',  'Ngo',    'Corporate Secretary',                'Manager',   'DIV-EXEC', 'DEPT-EXEC', 'EMP-HO-001',   'manager',   '2020-03-01'],
  [13, 'Trong Nghia','Duong',  'Head of Business Intelligence',      'Manager',   'DIV-EXEC', 'DEPT-EXEC', 'EMP-HO-003',   'manager',   '2020-06-01'],
  [14, 'Thi Linh',   'Ly',     'Executive Assistant to CEO',         'Specialist','DIV-EXEC', 'DEPT-EXEC', 'EMP-HO-001',   'specialist','2021-01-10'],
  [15, 'Thi Yen',    'Nguyen', 'Senior Policy Analyst',              'Specialist','DIV-EXEC', 'DEPT-EXEC', 'EMP-HO-008',   'specialist','2021-04-01'],
  [16, 'Van Duc',    'Tran',   'Senior Strategic Planner',           'Specialist','DIV-EXEC', 'DEPT-EXEC', 'EMP-HO-008',   'specialist','2021-07-01'],
  [17, 'Thi Ngoc',   'Le',     'Internal Auditor',                   'Specialist','DIV-EXEC', 'DEPT-EXEC', 'EMP-HO-011',   'specialist','2022-01-03'],
  [18, 'Xuan Truong','Pham',   'Compliance Coordinator',             'Specialist','DIV-EXEC', 'DEPT-EXEC', 'EMP-HO-007',   'specialist','2022-04-01'],
  [19, 'Thi Thuy',   'Hoang',  'Executive Administrative Staff',     'Staff',     'DIV-EXEC', 'DEPT-EXEC', 'EMP-HO-012',   'staff',     '2022-09-01'],
  [20, 'Van Hung',   'Phan',   'Administrative Staff',               'Staff',     'DIV-EXEC', 'DEPT-EXEC', 'EMP-HO-012',   'staff',     '2023-01-10'],
];

// DIV-BM: 021–050 (DEPT-SALES: 021-036, DEPT-MKT: 024+037-050)
const hoBMRows: Row[] = [
  [21, 'Tien Dung',  'Vu',     'Business & Marketing Director',      'Director',  'DIV-BM',   'DEPT-SALES', 'EMP-HO-004',   'director',  '2019-05-01'],
  [22, 'Thi Van',    'Dang',   'Business Development Senior Manager','Manager',   'DIV-BM',   'DEPT-SALES', 'EMP-HO-021',   'manager',   '2020-01-10'],
  [23, 'Hoai Nam',   'Bui',    'Sales Manager',                      'Manager',   'DIV-BM',   'DEPT-SALES', 'EMP-HO-021',   'manager',   '2020-03-15'],
  [24, 'Thi Loan',   'Do',     'Marketing Manager',                  'Manager',   'DIV-BM',   'DEPT-MKT',  'EMP-HO-021',   'manager',   '2020-05-01'],
  [25, 'Van Long',   'Ho',     'Sales Team Lead',                    'Leader',    'DIV-BM',   'DEPT-SALES', 'EMP-HO-023',   'leader',    '2021-01-05'],
  [26, 'Thi Phuong', 'Ngo',    'Key Account Executive',              'Specialist','DIV-BM',   'DEPT-SALES', 'EMP-HO-025',   'specialist','2021-04-01'],
  [27, 'Duc Thinh',  'Duong',  'Sales Specialist',                   'Specialist','DIV-BM',   'DEPT-SALES', 'EMP-HO-025',   'specialist','2021-04-01'],
  [28, 'Thi Quynh',  'Ly',     'Sales Specialist',                   'Specialist','DIV-BM',   'DEPT-SALES', 'EMP-HO-025',   'specialist','2021-07-01'],
  [29, 'Van Nam',    'Nguyen', 'Sales Representative',               'Staff',     'DIV-BM',   'DEPT-SALES', 'EMP-HO-025',   'staff',     '2022-01-10'],
  [30, 'Thi My',     'Tran',   'Sales Representative',               'Staff',     'DIV-BM',   'DEPT-SALES', 'EMP-HO-025',   'staff',     '2022-01-10'],
  [31, 'Van Huy',    'Le',     'Corporate Sales Specialist',         'Specialist','DIV-BM',   'DEPT-SALES', 'EMP-HO-023',   'specialist','2022-04-01'],
  [32, 'Thi Lam',    'Pham',   'Sales Coordinator',                  'Staff',     'DIV-BM',   'DEPT-SALES', 'EMP-HO-023',   'staff',     '2022-07-01'],
  [33, 'Van Khanh',  'Hoang',  'Sales Coordinator',                  'Staff',     'DIV-BM',   'DEPT-SALES', 'EMP-HO-023',   'staff',     '2022-09-01'],
  [34, 'Thi Nhi',    'Phan',   'Business Dev Coordinator',           'Staff',     'DIV-BM',   'DEPT-SALES', 'EMP-HO-022',   'staff',     '2023-01-05'],
  [35, 'Phu Thinh',  'Vu',     'Sales Administrator',                'Staff',     'DIV-BM',   'DEPT-SALES', 'EMP-HO-023',   'staff',     '2023-04-01'],
  [36, 'Thi Xuan',   'Dang',   'Sales Administrator',                'Staff',     'DIV-BM',   'DEPT-SALES', 'EMP-HO-023',   'staff',     '2023-07-01'],
  [37, 'Minh Chau',  'Bui',    'Digital Marketing Team Lead',        'Leader',    'DIV-BM',   'DEPT-MKT',  'EMP-HO-024',   'leader',    '2021-01-15'],
  [38, 'Thi Hong',   'Do',     'Brand Marketing Specialist',         'Specialist','DIV-BM',   'DEPT-MKT',  'EMP-HO-037',   'specialist','2021-04-01'],
  [39, 'Van Phuc',   'Ho',     'Digital Marketing Specialist',       'Specialist','DIV-BM',   'DEPT-MKT',  'EMP-HO-037',   'specialist','2021-07-01'],
  [40, 'Thi Hau',    'Ngo',    'Content Specialist',                 'Specialist','DIV-BM',   'DEPT-MKT',  'EMP-HO-037',   'specialist','2022-01-05'],
  [41, 'Thu Ha',     'Duong',  'SEO / Analytics Specialist',         'Specialist','DIV-BM',   'DEPT-MKT',  'EMP-HO-037',   'specialist','2022-01-05'],
  [42, 'Thi Nhung',  'Ly',     'Marketing Coordinator',              'Staff',     'DIV-BM',   'DEPT-MKT',  'EMP-HO-024',   'staff',     '2022-04-01'],
  [43, 'Van Thinh',  'Nguyen', 'Marketing Coordinator',              'Staff',     'DIV-BM',   'DEPT-MKT',  'EMP-HO-024',   'staff',     '2022-07-01'],
  [44, 'Thi Bich',   'Tran',   'Events & PR Coordinator',            'Staff',     'DIV-BM',   'DEPT-MKT',  'EMP-HO-037',   'staff',     '2022-09-01'],
  [45, 'Khanh Linh', 'Le',     'PR Specialist',                      'Specialist','DIV-BM',   'DEPT-MKT',  'EMP-HO-037',   'specialist','2023-01-10'],
  [46, 'Van Thanh',  'Pham',   'Graphic Designer',                   'Specialist','DIV-BM',   'DEPT-MKT',  'EMP-HO-037',   'specialist','2023-01-10'],
  [47, 'Thi Dao',    'Hoang',  'Marketing Administrator',            'Staff',     'DIV-BM',   'DEPT-MKT',  'EMP-HO-024',   'staff',     '2023-04-01'],
  [48, 'Ngoc Hai',   'Phan',   'Marketing Administrator',            'Staff',     'DIV-BM',   'DEPT-MKT',  'EMP-HO-024',   'staff',     '2023-07-01'],
  [49, 'Thi Cam',    'Vu',     'Marketing Executive',                'Staff',     'DIV-BM',   'DEPT-MKT',  'EMP-HO-024',   'staff',     '2023-09-01'],
  [50, 'Van Binh',   'Dang',   'Junior Marketing Executive',         'Staff',     'DIV-BM',   'DEPT-MKT',  'EMP-HO-024',   'staff',     '2024-01-05'],
];

// DIV-HR: 051–080 (DEPT-HR: 051-053+055-066=15, DEPT-ADMIN: 054+067-080=15)
const hoHRRows: Row[] = [
  [51, 'Bich Ngoc',  'Bui',    'HR & Admin Director',                'Director',  'DIV-HR',   'DEPT-HR',   'EMP-HO-005',   'director',  '2019-06-01'],
  [52, 'Van Lam',    'Do',     'HR Senior Manager',                  'Manager',   'DIV-HR',   'DEPT-HR',   'EMP-HO-051',   'manager',   '2020-02-01'],
  [53, 'Thi Minh',   'Ho',     'HR Manager',                         'Manager',   'DIV-HR',   'DEPT-HR',   'EMP-HO-051',   'manager',   '2020-04-01'],
  [54, 'Thu Trang',  'Ngo',    'Admin Manager',                      'Manager',   'DIV-HR',   'DEPT-ADMIN','EMP-HO-051',   'manager',   '2020-06-01'],
  [55, 'Van Giang',  'Duong',  'Recruitment Team Lead',              'Leader',    'DIV-HR',   'DEPT-HR',   'EMP-HO-053',   'leader',    '2021-01-10'],
  [56, 'Thi Tuyet',  'Ly',     'Recruitment Specialist',             'Specialist','DIV-HR',   'DEPT-HR',   'EMP-HO-055',   'specialist','2021-04-01'],
  [57, 'Hong Nhung', 'Nguyen', 'Recruitment Specialist',             'Specialist','DIV-HR',   'DEPT-HR',   'EMP-HO-055',   'specialist','2021-04-01'],
  [58, 'Van Loi',    'Tran',   'L&D Specialist',                     'Specialist','DIV-HR',   'DEPT-HR',   'EMP-HO-053',   'specialist','2021-07-01'],
  [59, 'Thi Diem',   'Le',     'Performance Management Specialist',  'Specialist','DIV-HR',   'DEPT-HR',   'EMP-HO-053',   'specialist','2021-07-01'],
  [60, 'Van Hung',   'Pham',   'Payroll Specialist',                 'Specialist','DIV-HR',   'DEPT-HR',   'EMP-HO-052',   'specialist','2022-01-05'],
  [61, 'Thanh Hang', 'Hoang',  'HR Coordinator',                     'Staff',     'DIV-HR',   'DEPT-HR',   'EMP-HO-053',   'staff',     '2022-01-05'],
  [62, 'Van Dung',   'Phan',   'HR Coordinator',                     'Staff',     'DIV-HR',   'DEPT-HR',   'EMP-HO-053',   'staff',     '2022-04-01'],
  [63, 'Thi Loan2',  'Vu',     'HR Executive',                       'Staff',     'DIV-HR',   'DEPT-HR',   'EMP-HO-055',   'staff',     '2022-07-01'],
  [64, 'Van Cuong',  'Dang',   'Welfare Coordinator',                'Staff',     'DIV-HR',   'DEPT-HR',   'EMP-HO-055',   'staff',     '2022-09-01'],
  [65, 'Thi Nga',    'Bui',    'HR Executive',                       'Staff',     'DIV-HR',   'DEPT-HR',   'EMP-HO-053',   'staff',     '2023-01-10'],
  [66, 'Van Phong',  'Do',     'HR Executive',                       'Staff',     'DIV-HR',   'DEPT-HR',   'EMP-HO-053',   'staff',     '2023-04-01'],
  [67, 'Thi Trinh',  'Ho',     'Admin Team Lead',                    'Leader',    'DIV-HR',   'DEPT-ADMIN','EMP-HO-054',   'leader',    '2021-02-01'],
  [68, 'Van Thinh2', 'Ngo',    'Office Administration Specialist',   'Specialist','DIV-HR',   'DEPT-ADMIN','EMP-HO-067',   'specialist','2021-04-01'],
  [69, 'Thi Mai2',   'Duong',  'Facilities Administrator',           'Specialist','DIV-HR',   'DEPT-ADMIN','EMP-HO-067',   'specialist','2021-07-01'],
  [70, 'Van Loc',    'Ly',     'Reception & Communication Specialist','Specialist','DIV-HR',  'DEPT-ADMIN','EMP-HO-067',   'specialist','2022-01-05'],
  [71, 'Thi Ha',     'Nguyen', 'Procurement Coordinator',            'Staff',     'DIV-HR',   'DEPT-ADMIN','EMP-HO-054',   'staff',     '2022-01-05'],
  [72, 'Van Cuong2', 'Tran',   'Office Administrator',               'Staff',     'DIV-HR',   'DEPT-ADMIN','EMP-HO-067',   'staff',     '2022-04-01'],
  [73, 'Thi Kim',    'Le',     'Administrative Executive',           'Staff',     'DIV-HR',   'DEPT-ADMIN','EMP-HO-067',   'staff',     '2022-07-01'],
  [74, 'Van Son',    'Pham',   'Administrative Executive',           'Staff',     'DIV-HR',   'DEPT-ADMIN','EMP-HO-067',   'staff',     '2022-09-01'],
  [75, 'Thi Chi',    'Hoang',  'Document Management Staff',          'Staff',     'DIV-HR',   'DEPT-ADMIN','EMP-HO-054',   'staff',     '2023-01-10'],
  [76, 'Van Nam2',   'Phan',   'Administrative Staff',               'Staff',     'DIV-HR',   'DEPT-ADMIN','EMP-HO-054',   'staff',     '2023-01-10'],
  [77, 'Thi Uyen',   'Vu',     'Administrative Staff',               'Staff',     'DIV-HR',   'DEPT-ADMIN','EMP-HO-054',   'staff',     '2023-04-01'],
  [78, 'Van Dat',    'Dang',   'Administrative Staff',               'Staff',     'DIV-HR',   'DEPT-ADMIN','EMP-HO-054',   'staff',     '2023-07-01'],
  [79, 'Thi Thao',   'Bui',    'Office Staff',                       'Staff',     'DIV-HR',   'DEPT-ADMIN','EMP-HO-054',   'staff',     '2023-09-01'],
  [80, 'Van Trung',  'Do',     'Office Staff',                       'Staff',     'DIV-HR',   'DEPT-ADMIN','EMP-HO-054',   'staff',     '2024-01-05'],
];

// DIV-TECH: 081–110 (DEPT-TECH: 081-083+085-095=14, DEPT-IT: 084+096-110=16)
const hoTechRows: Row[] = [
  [81,  'Van Hoang',  'Ho',     'Technology & Engineering Director',  'Director',  'DIV-TECH', 'DEPT-TECH', 'EMP-HO-006',   'director',  '2019-08-01'],
  [82,  'Thi Hanh',   'Ngo',    'Senior Technology Manager',          'Manager',   'DIV-TECH', 'DEPT-TECH', 'EMP-HO-081',   'manager',   '2020-01-15'],
  [83,  'Quang Khai', 'Duong',  'Technology Manager',                 'Manager',   'DIV-TECH', 'DEPT-TECH', 'EMP-HO-081',   'manager',   '2020-03-01'],
  [84,  'Van Hai',    'Ly',     'IT Manager',                         'Manager',   'DIV-TECH', 'DEPT-IT',   'EMP-HO-081',   'manager',   '2020-05-01'],
  [85,  'Thi Lien',   'Nguyen', 'Software Engineering Team Lead',     'Leader',    'DIV-TECH', 'DEPT-TECH', 'EMP-HO-083',   'leader',    '2021-01-10'],
  [86,  'Duc Anh',    'Tran',   'Senior Software Engineer',           'Specialist','DIV-TECH', 'DEPT-TECH', 'EMP-HO-085',   'specialist','2021-04-01'],
  [87,  'Thi Tam',    'Le',     'Software Engineer',                  'Specialist','DIV-TECH', 'DEPT-TECH', 'EMP-HO-085',   'specialist','2021-07-01'],
  [88,  'Van Thanh2', 'Pham',   'Backend Developer',                  'Specialist','DIV-TECH', 'DEPT-TECH', 'EMP-HO-085',   'specialist','2022-01-05'],
  [89,  'Thi Thu2',   'Hoang',  'Frontend Developer',                 'Specialist','DIV-TECH', 'DEPT-TECH', 'EMP-HO-085',   'specialist','2022-01-05'],
  [90,  'Van Long2',  'Phan',   'QA Engineer',                        'Specialist','DIV-TECH', 'DEPT-TECH', 'EMP-HO-083',   'specialist','2022-04-01'],
  [91,  'Thi Kieu',   'Vu',     'DevOps Engineer',                    'Specialist','DIV-TECH', 'DEPT-TECH', 'EMP-HO-083',   'specialist','2022-07-01'],
  [92,  'Van Phuc2',  'Dang',   'Data Analyst',                       'Specialist','DIV-TECH', 'DEPT-TECH', 'EMP-HO-082',   'specialist','2022-09-01'],
  [93,  'Thi Oanh',   'Bui',    'Product Manager',                    'Manager',   'DIV-TECH', 'DEPT-TECH', 'EMP-HO-081',   'manager',   '2023-01-10'],
  [94,  'Van Khang',  'Do',     'Junior Developer',                   'Staff',     'DIV-TECH', 'DEPT-TECH', 'EMP-HO-085',   'staff',     '2023-04-01'],
  [95,  'Thi Thong',  'Ho',     'Junior QA Engineer',                 'Staff',     'DIV-TECH', 'DEPT-TECH', 'EMP-HO-085',   'staff',     '2023-07-01'],
  [96,  'Van My',     'Ngo',    'IT Infrastructure Team Lead',        'Leader',    'DIV-TECH', 'DEPT-IT',   'EMP-HO-084',   'leader',    '2021-01-15'],
  [97,  'Thi Hong2',  'Duong',  'Network Engineer',                   'Specialist','DIV-TECH', 'DEPT-IT',   'EMP-HO-096',   'specialist','2021-04-01'],
  [98,  'Van Son2',   'Ly',     'System Administrator',               'Specialist','DIV-TECH', 'DEPT-IT',   'EMP-HO-096',   'specialist','2021-07-01'],
  [99,  'Thi Thu3',   'Nguyen', 'Database Administrator',             'Specialist','DIV-TECH', 'DEPT-IT',   'EMP-HO-096',   'specialist','2022-01-05'],
  [100, 'Van Bien',   'Tran',   'IT Security Specialist',             'Specialist','DIV-TECH', 'DEPT-IT',   'EMP-HO-084',   'specialist','2022-01-05'],
  [101, 'Thi Lan2',   'Le',     'IT Support Specialist',              'Specialist','DIV-TECH', 'DEPT-IT',   'EMP-HO-096',   'specialist','2022-04-01'],
  [102, 'Van Giang2', 'Pham',   'IT Helpdesk Specialist',             'Specialist','DIV-TECH', 'DEPT-IT',   'EMP-HO-096',   'specialist','2022-07-01'],
  [103, 'Thi Thu4',   'Hoang',  'Cloud Infrastructure Engineer',      'Specialist','DIV-TECH', 'DEPT-IT',   'EMP-HO-084',   'specialist','2022-09-01'],
  [104, 'Van Kiet',   'Phan',   'IT Coordinator',                     'Staff',     'DIV-TECH', 'DEPT-IT',   'EMP-HO-084',   'staff',     '2023-01-10'],
  [105, 'Thi Hue',    'Vu',     'IT Support Staff',                   'Staff',     'DIV-TECH', 'DEPT-IT',   'EMP-HO-096',   'staff',     '2023-01-10'],
  [106, 'Van An2',    'Dang',   'IT Support Staff',                   'Staff',     'DIV-TECH', 'DEPT-IT',   'EMP-HO-096',   'staff',     '2023-04-01'],
  [107, 'Thi Phuong2','Bui',    'IT Executive',                       'Staff',     'DIV-TECH', 'DEPT-IT',   'EMP-HO-096',   'staff',     '2023-07-01'],
  [108, 'Van Linh',   'Do',     'IT Executive',                       'Staff',     'DIV-TECH', 'DEPT-IT',   'EMP-HO-096',   'staff',     '2023-09-01'],
  [109, 'Thi Ngan',   'Ho',     'IT Technician',                      'Staff',     'DIV-TECH', 'DEPT-IT',   'EMP-HO-096',   'staff',     '2024-01-05'],
  [110, 'Van Thai',   'Ngo',    'IT Technician',                      'Staff',     'DIV-TECH', 'DEPT-IT',   'EMP-HO-096',   'staff',     '2024-03-01'],
];

// DIV-OPS: 111–140 (DEPT-OPS: 111-113+115-126=15, DEPT-QA: 114+127-140=15)
const hoOpsRows: Row[] = [
  [111, 'Thi Hien',   'Duong',  'Operations Director',                'Director',  'DIV-OPS',  'DEPT-OPS',  'EMP-HO-003',   'director',  '2019-09-01'],
  [112, 'Van Tung',   'Ly',     'Senior Operations Manager',          'Manager',   'DIV-OPS',  'DEPT-OPS',  'EMP-HO-111',   'manager',   '2020-02-01'],
  [113, 'Thi Hien2',  'Nguyen', 'Operations Manager',                 'Manager',   'DIV-OPS',  'DEPT-OPS',  'EMP-HO-111',   'manager',   '2020-04-01'],
  [114, 'Van Truong', 'Tran',   'Quality Assurance Manager',          'Manager',   'DIV-OPS',  'DEPT-QA',   'EMP-HO-111',   'manager',   '2020-06-01'],
  [115, 'Thi Ngat',   'Le',     'Operations Team Lead',               'Leader',    'DIV-OPS',  'DEPT-OPS',  'EMP-HO-113',   'leader',    '2021-01-10'],
  [116, 'Van Duc2',   'Pham',   'Operations Specialist',              'Specialist','DIV-OPS',  'DEPT-OPS',  'EMP-HO-115',   'specialist','2021-04-01'],
  [117, 'Thi Lan3',   'Hoang',  'Process Improvement Specialist',     'Specialist','DIV-OPS',  'DEPT-OPS',  'EMP-HO-115',   'specialist','2021-07-01'],
  [118, 'Van Hung2',  'Phan',   'Operations Analyst',                 'Specialist','DIV-OPS',  'DEPT-OPS',  'EMP-HO-112',   'specialist','2022-01-05'],
  [119, 'Thi Tam2',   'Vu',     'Operations Coordinator',             'Staff',     'DIV-OPS',  'DEPT-OPS',  'EMP-HO-113',   'staff',     '2022-01-05'],
  [120, 'Van Minh2',  'Dang',   'Operations Coordinator',             'Staff',     'DIV-OPS',  'DEPT-OPS',  'EMP-HO-113',   'staff',     '2022-04-01'],
  [121, 'Thi Thu5',   'Bui',    'Operations Executive',               'Staff',     'DIV-OPS',  'DEPT-OPS',  'EMP-HO-115',   'staff',     '2022-07-01'],
  [122, 'Van Quang',  'Do',     'Operations Executive',               'Staff',     'DIV-OPS',  'DEPT-OPS',  'EMP-HO-115',   'staff',     '2022-09-01'],
  [123, 'Thi Thanh',  'Ho',     'Operations Staff',                   'Staff',     'DIV-OPS',  'DEPT-OPS',  'EMP-HO-113',   'staff',     '2023-01-10'],
  [124, 'Van Hung3',  'Ngo',    'Operations Staff',                   'Staff',     'DIV-OPS',  'DEPT-OPS',  'EMP-HO-113',   'staff',     '2023-04-01'],
  [125, 'Thi Hoa2',   'Duong',  'Operations Staff',                   'Staff',     'DIV-OPS',  'DEPT-OPS',  'EMP-HO-113',   'staff',     '2023-07-01'],
  [126, 'Van Long3',  'Ly',     'Operations Staff',                   'Staff',     'DIV-OPS',  'DEPT-OPS',  'EMP-HO-113',   'staff',     '2024-01-05'],
  [127, 'Thi Thu6',   'Nguyen', 'QA Team Lead',                       'Leader',    'DIV-OPS',  'DEPT-QA',   'EMP-HO-114',   'leader',    '2021-02-01'],
  [128, 'Van Thai2',  'Tran',   'QA Specialist',                      'Specialist','DIV-OPS',  'DEPT-QA',   'EMP-HO-127',   'specialist','2021-05-01'],
  [129, 'Thi Diem2',  'Le',     'Quality Control Specialist',         'Specialist','DIV-OPS',  'DEPT-QA',   'EMP-HO-127',   'specialist','2021-07-01'],
  [130, 'Van Nghia',  'Pham',   'QA Analyst',                         'Specialist','DIV-OPS',  'DEPT-QA',   'EMP-HO-114',   'specialist','2022-01-05'],
  [131, 'Thi Phuong3','Hoang',  'QA Coordinator',                     'Staff',     'DIV-OPS',  'DEPT-QA',   'EMP-HO-114',   'staff',     '2022-01-05'],
  [132, 'Van Toan',   'Phan',   'QA Coordinator',                     'Staff',     'DIV-OPS',  'DEPT-QA',   'EMP-HO-127',   'staff',     '2022-04-01'],
  [133, 'Thi Bao',    'Vu',     'QA Executive',                       'Staff',     'DIV-OPS',  'DEPT-QA',   'EMP-HO-127',   'staff',     '2022-07-01'],
  [134, 'Van Viet',   'Dang',   'QA Executive',                       'Staff',     'DIV-OPS',  'DEPT-QA',   'EMP-HO-127',   'staff',     '2022-09-01'],
  [135, 'Thi Nhung2', 'Bui',    'QA Staff',                           'Staff',     'DIV-OPS',  'DEPT-QA',   'EMP-HO-114',   'staff',     '2023-01-10'],
  [136, 'Van Phuoc',  'Do',     'QA Staff',                           'Staff',     'DIV-OPS',  'DEPT-QA',   'EMP-HO-114',   'staff',     '2023-01-10'],
  [137, 'Thi Mai3',   'Ho',     'QA Staff',                           'Staff',     'DIV-OPS',  'DEPT-QA',   'EMP-HO-114',   'staff',     '2023-04-01'],
  [138, 'Van An3',    'Ngo',    'QA Staff',                           'Staff',     'DIV-OPS',  'DEPT-QA',   'EMP-HO-114',   'staff',     '2023-07-01'],
  [139, 'Thi Tam3',   'Duong',  'QA Staff',                           'Staff',     'DIV-OPS',  'DEPT-QA',   'EMP-HO-114',   'staff',     '2023-09-01'],
  [140, 'Van Minh3',  'Ly',     'QA Staff',                           'Staff',     'DIV-OPS',  'DEPT-QA',   'EMP-HO-114',   'staff',     '2024-01-05'],
];

// DIV-FIN: 141–170 (DEPT-FIN: 141-143+145-156=15, DEPT-ACCT: 144+157-170=15)
const hoFinRows: Row[] = [
  [141, 'Thi Hue2',   'Nguyen', 'Finance Director',                   'Director',  'DIV-FIN',  'DEPT-FIN',  'EMP-HO-002',   'director',  '2019-10-01'],
  [142, 'Van Thien',  'Tran',   'Senior Finance Manager',             'Manager',   'DIV-FIN',  'DEPT-FIN',  'EMP-HO-141',   'manager',   '2020-02-01'],
  [143, 'Thi Ngoc2',  'Le',     'Finance Manager',                    'Manager',   'DIV-FIN',  'DEPT-FIN',  'EMP-HO-141',   'manager',   '2020-04-01'],
  [144, 'Van Quan',   'Pham',   'Accounting Manager',                 'Manager',   'DIV-FIN',  'DEPT-ACCT', 'EMP-HO-141',   'manager',   '2020-06-01'],
  [145, 'Thi Trang',  'Hoang',  'Financial Planning Team Lead',       'Leader',    'DIV-FIN',  'DEPT-FIN',  'EMP-HO-143',   'leader',    '2021-01-10'],
  [146, 'Van Thang',  'Phan',   'Financial Analyst',                  'Specialist','DIV-FIN',  'DEPT-FIN',  'EMP-HO-145',   'specialist','2021-04-01'],
  [147, 'Thi Huong2', 'Vu',     'Financial Planning Specialist',      'Specialist','DIV-FIN',  'DEPT-FIN',  'EMP-HO-145',   'specialist','2021-07-01'],
  [148, 'Van Phong2', 'Dang',   'Budget Analyst',                     'Specialist','DIV-FIN',  'DEPT-FIN',  'EMP-HO-142',   'specialist','2022-01-05'],
  [149, 'Thi Trang2', 'Bui',    'Finance Coordinator',                'Staff',     'DIV-FIN',  'DEPT-FIN',  'EMP-HO-143',   'staff',     '2022-01-05'],
  [150, 'Van Hao',    'Do',     'Finance Coordinator',                'Staff',     'DIV-FIN',  'DEPT-FIN',  'EMP-HO-143',   'staff',     '2022-04-01'],
  [151, 'Thi Lan4',   'Ho',     'Finance Executive',                  'Staff',     'DIV-FIN',  'DEPT-FIN',  'EMP-HO-145',   'staff',     '2022-07-01'],
  [152, 'Van Luc',    'Ngo',    'Finance Executive',                  'Staff',     'DIV-FIN',  'DEPT-FIN',  'EMP-HO-145',   'staff',     '2022-09-01'],
  [153, 'Thi Xuan2',  'Duong',  'Treasury Specialist',                'Specialist','DIV-FIN',  'DEPT-FIN',  'EMP-HO-143',   'specialist','2023-01-10'],
  [154, 'Van Tu',     'Ly',     'Finance Staff',                      'Staff',     'DIV-FIN',  'DEPT-FIN',  'EMP-HO-143',   'staff',     '2023-04-01'],
  [155, 'Thi Hoa3',   'Nguyen', 'Finance Staff',                      'Staff',     'DIV-FIN',  'DEPT-FIN',  'EMP-HO-143',   'staff',     '2023-07-01'],
  [156, 'Van Nhan',   'Tran',   'Finance Staff',                      'Staff',     'DIV-FIN',  'DEPT-FIN',  'EMP-HO-143',   'staff',     '2024-01-05'],
  [157, 'Thi Xuan3',  'Le',     'Accounting Team Lead',               'Leader',    'DIV-FIN',  'DEPT-ACCT', 'EMP-HO-144',   'leader',    '2021-02-01'],
  [158, 'Van Tien',   'Pham',   'Senior Accountant',                  'Specialist','DIV-FIN',  'DEPT-ACCT', 'EMP-HO-157',   'specialist','2021-05-01'],
  [159, 'Thi Chau',   'Hoang',  'General Ledger Accountant',          'Specialist','DIV-FIN',  'DEPT-ACCT', 'EMP-HO-157',   'specialist','2021-07-01'],
  [160, 'Van Loc2',   'Phan',   'Accounts Payable Specialist',        'Specialist','DIV-FIN',  'DEPT-ACCT', 'EMP-HO-144',   'specialist','2022-01-05'],
  [161, 'Thi Nhi2',   'Vu',     'Accounts Receivable Specialist',     'Specialist','DIV-FIN',  'DEPT-ACCT', 'EMP-HO-144',   'specialist','2022-01-05'],
  [162, 'Van Duy',    'Dang',   'Payroll Accountant',                 'Specialist','DIV-FIN',  'DEPT-ACCT', 'EMP-HO-157',   'specialist','2022-04-01'],
  [163, 'Thi Thuong', 'Bui',    'Tax Accountant',                     'Specialist','DIV-FIN',  'DEPT-ACCT', 'EMP-HO-157',   'specialist','2022-07-01'],
  [164, 'Van Thanh3', 'Do',     'Accounting Coordinator',             'Staff',     'DIV-FIN',  'DEPT-ACCT', 'EMP-HO-144',   'staff',     '2022-09-01'],
  [165, 'Thi Nhung3', 'Ho',     'Accounting Executive',               'Staff',     'DIV-FIN',  'DEPT-ACCT', 'EMP-HO-157',   'staff',     '2023-01-10'],
  [166, 'Van Binh2',  'Ngo',    'Accounting Executive',               'Staff',     'DIV-FIN',  'DEPT-ACCT', 'EMP-HO-157',   'staff',     '2023-01-10'],
  [167, 'Thi Cam2',   'Duong',  'Accounting Staff',                   'Staff',     'DIV-FIN',  'DEPT-ACCT', 'EMP-HO-144',   'staff',     '2023-04-01'],
  [168, 'Van Khanh2', 'Ly',     'Accounting Staff',                   'Staff',     'DIV-FIN',  'DEPT-ACCT', 'EMP-HO-144',   'staff',     '2023-07-01'],
  [169, 'Thi Hanh2',  'Nguyen', 'Accounting Staff',                   'Staff',     'DIV-FIN',  'DEPT-ACCT', 'EMP-HO-144',   'staff',     '2023-09-01'],
  [170, 'Van Chung',  'Tran',   'Junior Accountant',                  'Staff',     'DIV-FIN',  'DEPT-ACCT', 'EMP-HO-144',   'staff',     '2024-01-05'],
];

// DIV-GOV: 171–200 (DEPT-LEGAL: 171-173+175-185=14, DEPT-COMP: 174+186-200=16)
const hoGovRows: Row[] = [
  [171, 'Thi Oanh2',  'Le',     'Legal & Governance Director',        'Director',  'DIV-GOV',  'DEPT-LEGAL','EMP-HO-007',   'director',  '2019-11-01'],
  [172, 'Van Hoa',    'Pham',   'Senior Legal Counsel',               'Manager',   'DIV-GOV',  'DEPT-LEGAL','EMP-HO-171',   'manager',   '2020-02-01'],
  [173, 'Thi Dung',   'Hoang',  'Legal Manager',                      'Manager',   'DIV-GOV',  'DEPT-LEGAL','EMP-HO-171',   'manager',   '2020-04-01'],
  [174, 'Van Son3',   'Phan',   'Compliance & Quality Governance Mgr','Manager',   'DIV-GOV',  'DEPT-COMP', 'EMP-HO-171',   'manager',   '2020-06-01'],
  [175, 'Thi Mai4',   'Vu',     'Corporate Legal Team Lead',          'Leader',    'DIV-GOV',  'DEPT-LEGAL','EMP-HO-173',   'leader',    '2021-01-10'],
  [176, 'Van Nghia2', 'Dang',   'Corporate Legal Specialist',         'Specialist','DIV-GOV',  'DEPT-LEGAL','EMP-HO-175',   'specialist','2021-04-01'],
  [177, 'Thi Lan5',   'Bui',    'Contract Specialist',                'Specialist','DIV-GOV',  'DEPT-LEGAL','EMP-HO-175',   'specialist','2021-07-01'],
  [178, 'Van Duc3',   'Do',     'Regulatory Affairs Specialist',      'Specialist','DIV-GOV',  'DEPT-LEGAL','EMP-HO-172',   'specialist','2022-01-05'],
  [179, 'Thi Thu7',   'Ho',     'Legal Coordinator',                  'Staff',     'DIV-GOV',  'DEPT-LEGAL','EMP-HO-173',   'staff',     '2022-01-05'],
  [180, 'Van Kien',   'Ngo',    'Legal Executive',                    'Staff',     'DIV-GOV',  'DEPT-LEGAL','EMP-HO-173',   'staff',     '2022-04-01'],
  [181, 'Thi Hoa4',   'Duong',  'Legal Executive',                    'Staff',     'DIV-GOV',  'DEPT-LEGAL','EMP-HO-175',   'staff',     '2022-07-01'],
  [182, 'Van Nhan2',  'Ly',     'Legal Staff',                        'Staff',     'DIV-GOV',  'DEPT-LEGAL','EMP-HO-173',   'staff',     '2022-09-01'],
  [183, 'Thi Diep',   'Nguyen', 'Legal Staff',                        'Staff',     'DIV-GOV',  'DEPT-LEGAL','EMP-HO-173',   'staff',     '2023-01-10'],
  [184, 'Van Thinh3', 'Tran',   'Legal Staff',                        'Staff',     'DIV-GOV',  'DEPT-LEGAL','EMP-HO-173',   'staff',     '2023-04-01'],
  [185, 'Thi Quyen',  'Le',     'Legal Administrator',                'Staff',     'DIV-GOV',  'DEPT-LEGAL','EMP-HO-173',   'staff',     '2024-01-05'],
  [186, 'Van Long4',  'Pham',   'Compliance Team Lead',               'Leader',    'DIV-GOV',  'DEPT-COMP', 'EMP-HO-174',   'leader',    '2021-02-01'],
  [187, 'Thi Tuyen2', 'Hoang',  'Healthcare Compliance Specialist',   'Specialist','DIV-GOV',  'DEPT-COMP', 'EMP-HO-186',   'specialist','2021-05-01'],
  [188, 'Van Cuong3', 'Phan',   'Quality Governance Specialist',      'Specialist','DIV-GOV',  'DEPT-COMP', 'EMP-HO-186',   'specialist','2021-07-01'],
  [189, 'Thi Nhu',    'Vu',     'Clinical Compliance Specialist',     'Specialist','DIV-GOV',  'DEPT-COMP', 'EMP-HO-174',   'specialist','2022-01-05'],
  [190, 'Van Sang',   'Dang',   'Risk Management Specialist',         'Specialist','DIV-GOV',  'DEPT-COMP', 'EMP-HO-174',   'specialist','2022-01-05'],
  [191, 'Thi Thuy2',  'Bui',    'Compliance Coordinator',             'Staff',     'DIV-GOV',  'DEPT-COMP', 'EMP-HO-174',   'staff',     '2022-04-01'],
  [192, 'Van Long5',  'Do',     'Compliance Executive',               'Staff',     'DIV-GOV',  'DEPT-COMP', 'EMP-HO-186',   'staff',     '2022-07-01'],
  [193, 'Thi Suong',  'Ho',     'Compliance Executive',               'Staff',     'DIV-GOV',  'DEPT-COMP', 'EMP-HO-186',   'staff',     '2022-09-01'],
  [194, 'Van Hau',    'Ngo',    'Accreditation Coordinator',          'Staff',     'DIV-GOV',  'DEPT-COMP', 'EMP-HO-174',   'staff',     '2023-01-10'],
  [195, 'Thi Tra',    'Duong',  'Compliance Staff',                   'Staff',     'DIV-GOV',  'DEPT-COMP', 'EMP-HO-174',   'staff',     '2023-01-10'],
  [196, 'Van Tri',    'Ly',     'Compliance Staff',                   'Staff',     'DIV-GOV',  'DEPT-COMP', 'EMP-HO-174',   'staff',     '2023-04-01'],
  [197, 'Thi Thi',    'Nguyen', 'Compliance Staff',                   'Staff',     'DIV-GOV',  'DEPT-COMP', 'EMP-HO-174',   'staff',     '2023-07-01'],
  [198, 'Van Chien',  'Tran',   'Compliance Staff',                   'Staff',     'DIV-GOV',  'DEPT-COMP', 'EMP-HO-174',   'staff',     '2023-09-01'],
  [199, 'Thi Linh2',  'Le',     'Quality Documentation Staff',        'Staff',     'DIV-GOV',  'DEPT-COMP', 'EMP-HO-186',   'staff',     '2024-01-05'],
  [200, 'Van Phat',   'Pham',   'Quality Documentation Staff',        'Staff',     'DIV-GOV',  'DEPT-COMP', 'EMP-HO-186',   'staff',     '2024-03-01'],
];

// ─── CS1 Employees (40) ───────────────────────────────────────────────────────
// DEPT-CS1-OPS: 001-005 (5), DEPT-CS1-MED: 006-015 (10), DEPT-CS1-NURS: 016-025 (10)
// DEPT-CS1-FRONT: 026-030 (5), DEPT-CS1-BILL: 031-033 (3), DEPT-CS1-PHARM: 034-036 (3)
// DEPT-CS1-STER: 037-038 (2), DEPT-CS1-FAC: 039-040 (2)

const cs1Rows: Row[] = [
  [1,  'Van Hung4',   'Hoang',  'CS1 Branch Director',                'Director',  'DIV-CS1',  'DEPT-CS1-OPS',  'EMP-HO-003',   'branch-manager','2019-07-01'],
  [2,  'Thi Linh3',   'Phan',   'Branch Operations Manager',          'Manager',   'DIV-CS1',  'DEPT-CS1-OPS',  'EMP-CS1-001',  'manager',   '2020-01-10'],
  [3,  'Van Toan2',   'Vu',     'Operations Coordinator',             'Specialist','DIV-CS1',  'DEPT-CS1-OPS',  'EMP-CS1-002',  'specialist','2021-03-01'],
  [4,  'Thi Thanh2',  'Dang',   'Administrative Coordinator',         'Staff',     'DIV-CS1',  'DEPT-CS1-OPS',  'EMP-CS1-002',  'staff',     '2022-01-05'],
  [5,  'Van Quan2',   'Bui',    'Operations Staff',                   'Staff',     'DIV-CS1',  'DEPT-CS1-OPS',  'EMP-CS1-002',  'staff',     '2023-01-10'],
  [6,  'Thi Bach',    'Do',     'Head of Medical',                    'Manager',   'DIV-CS1',  'DEPT-CS1-MED',  'EMP-CS1-001',  'manager',   '2020-02-01'],
  [7,  'Van Khuong',  'Ho',     'Senior Doctor / Physician',          'Specialist','DIV-CS1',  'DEPT-CS1-MED',  'EMP-CS1-006',  'specialist','2020-06-01'],
  [8,  'Thi Hoa5',    'Ngo',    'General Physician',                  'Specialist','DIV-CS1',  'DEPT-CS1-MED',  'EMP-CS1-006',  'specialist','2021-01-10'],
  [9,  'Van Nam3',    'Duong',  'General Physician',                  'Specialist','DIV-CS1',  'DEPT-CS1-MED',  'EMP-CS1-006',  'specialist','2021-04-01'],
  [10, 'Thi Oanh3',   'Ly',     'Specialist Physician (Internal Med)','Specialist','DIV-CS1',  'DEPT-CS1-MED',  'EMP-CS1-006',  'specialist','2021-07-01'],
  [11, 'Van Long6',   'Nguyen', 'Specialist Physician (Pediatrics)',  'Specialist','DIV-CS1',  'DEPT-CS1-MED',  'EMP-CS1-006',  'specialist','2022-01-05'],
  [12, 'Thi Ly',      'Tran',   'Radiologist',                        'Specialist','DIV-CS1',  'DEPT-CS1-MED',  'EMP-CS1-006',  'specialist','2022-04-01'],
  [13, 'Van Hung5',   'Le',     'Dental Surgeon',                     'Specialist','DIV-CS1',  'DEPT-CS1-MED',  'EMP-CS1-006',  'specialist','2022-07-01'],
  [14, 'Thi Hue3',    'Pham',   'Medical Technologist',               'Specialist','DIV-CS1',  'DEPT-CS1-MED',  'EMP-CS1-006',  'specialist','2022-09-01'],
  [15, 'Van Minh4',   'Hoang',  'Medical Assistant',                  'Staff',     'DIV-CS1',  'DEPT-CS1-MED',  'EMP-CS1-006',  'staff',     '2023-04-01'],
  [16, 'Thi Bich2',   'Phan',   'Head Nurse',                         'Manager',   'DIV-CS1',  'DEPT-CS1-NURS', 'EMP-CS1-006',  'manager',   '2020-03-01'],
  [17, 'Van Dat2',    'Vu',     'Registered Nurse (Senior)',          'Specialist','DIV-CS1',  'DEPT-CS1-NURS', 'EMP-CS1-016',  'specialist','2021-01-10'],
  [18, 'Thi Tuyen3',  'Dang',   'Registered Nurse',                   'Specialist','DIV-CS1',  'DEPT-CS1-NURS', 'EMP-CS1-016',  'specialist','2021-04-01'],
  [19, 'Van Tinh',    'Bui',    'Registered Nurse',                   'Specialist','DIV-CS1',  'DEPT-CS1-NURS', 'EMP-CS1-016',  'specialist','2021-07-01'],
  [20, 'Thi Giang',   'Do',     'Registered Nurse',                   'Specialist','DIV-CS1',  'DEPT-CS1-NURS', 'EMP-CS1-016',  'specialist','2022-01-05'],
  [21, 'Van Dinh',    'Ho',     'Registered Nurse',                   'Specialist','DIV-CS1',  'DEPT-CS1-NURS', 'EMP-CS1-016',  'specialist','2022-04-01'],
  [22, 'Thi Lien2',   'Ngo',    'Enrolled Nurse',                     'Staff',     'DIV-CS1',  'DEPT-CS1-NURS', 'EMP-CS1-016',  'staff',     '2022-07-01'],
  [23, 'Van Ha2',     'Duong',  'Enrolled Nurse',                     'Staff',     'DIV-CS1',  'DEPT-CS1-NURS', 'EMP-CS1-016',  'staff',     '2022-09-01'],
  [24, 'Thi Kien',    'Ly',     'Nursing Assistant',                  'Staff',     'DIV-CS1',  'DEPT-CS1-NURS', 'EMP-CS1-016',  'staff',     '2023-01-10'],
  [25, 'Van Tin',     'Nguyen', 'Nursing Assistant',                  'Staff',     'DIV-CS1',  'DEPT-CS1-NURS', 'EMP-CS1-016',  'staff',     '2023-07-01', 'On Leave'],
  [26, 'Thi Chieu',   'Tran',   'Front Office Manager',               'Manager',   'DIV-CS1',  'DEPT-CS1-FRONT','EMP-CS1-002',  'manager',   '2020-04-01'],
  [27, 'Van Hung6',   'Le',     'Patient Registration Specialist',    'Specialist','DIV-CS1',  'DEPT-CS1-FRONT','EMP-CS1-026',  'specialist','2021-04-01'],
  [28, 'Thi Hang',    'Pham',   'Patient Coordinator',                'Staff',     'DIV-CS1',  'DEPT-CS1-FRONT','EMP-CS1-026',  'staff',     '2022-01-05'],
  [29, 'Van Du',      'Hoang',  'Reception Staff',                    'Staff',     'DIV-CS1',  'DEPT-CS1-FRONT','EMP-CS1-026',  'staff',     '2022-07-01'],
  [30, 'Thi Thao2',   'Phan',   'Reception Staff',                    'Staff',     'DIV-CS1',  'DEPT-CS1-FRONT','EMP-CS1-026',  'staff',     '2023-01-10'],
  [31, 'Van Dung2',   'Vu',     'Billing Supervisor',                 'Leader',    'DIV-CS1',  'DEPT-CS1-BILL', 'EMP-CS1-026',  'leader',    '2020-05-01'],
  [32, 'Thi Bich3',   'Dang',   'Billing Specialist',                 'Specialist','DIV-CS1',  'DEPT-CS1-BILL', 'EMP-CS1-031',  'specialist','2021-07-01'],
  [33, 'Van Tuan2',   'Bui',    'Billing Staff',                      'Staff',     'DIV-CS1',  'DEPT-CS1-BILL', 'EMP-CS1-031',  'staff',     '2022-04-01'],
  [34, 'Thi Thuy3',   'Do',     'Chief Pharmacist',                   'Leader',    'DIV-CS1',  'DEPT-CS1-PHARM','EMP-CS1-002',  'leader',    '2020-06-01'],
  [35, 'Van Hung7',   'Ho',     'Pharmacy Assistant',                 'Specialist','DIV-CS1',  'DEPT-CS1-PHARM','EMP-CS1-034',  'specialist','2021-07-01'],
  [36, 'Thi Nha',     'Ngo',    'Inventory Specialist',               'Staff',     'DIV-CS1',  'DEPT-CS1-PHARM','EMP-CS1-034',  'staff',     '2022-07-01'],
  [37, 'Van Hoa2',    'Duong',  'Sterilization Supervisor',           'Leader',    'DIV-CS1',  'DEPT-CS1-STER', 'EMP-CS1-002',  'leader',    '2020-07-01'],
  [38, 'Thi Son',     'Ly',     'Sterilization Technician',           'Staff',     'DIV-CS1',  'DEPT-CS1-STER', 'EMP-CS1-037',  'staff',     '2022-01-10'],
  [39, 'Van Cuong4',  'Nguyen', 'Facility Supervisor',                'Leader',    'DIV-CS1',  'DEPT-CS1-FAC',  'EMP-CS1-002',  'leader',    '2020-08-01'],
  [40, 'Thi Nhung4',  'Tran',   'Facility Support Staff',             'Staff',     'DIV-CS1',  'DEPT-CS1-FAC',  'EMP-CS1-039',  'staff',     '2022-07-01'],
];

// ─── CS2 Employees (30) ───────────────────────────────────────────────────────
// DEPT-CS2-OPS: 001-004 (4), DEPT-CS2-MED: 005-011 (7), DEPT-CS2-NURS: 012-018 (7)
// DEPT-CS2-FRONT: 019-022 (4), DEPT-CS2-BILL: 023-024 (2), DEPT-CS2-PHARM: 025-026 (2)
// DEPT-CS2-STER: 027-028 (2), DEPT-CS2-FAC: 029-030 (2)

const cs2Rows: Row[] = [
  [1,  'Van Phuoc2',  'Le',     'CS2 Branch Director',                'Director',  'DIV-CS2',  'DEPT-CS2-OPS',  'EMP-HO-003',   'branch-manager','2020-01-10'],
  [2,  'Thi Lan6',    'Pham',   'Branch Operations Manager',          'Manager',   'DIV-CS2',  'DEPT-CS2-OPS',  'EMP-CS2-001',  'manager',   '2020-06-01'],
  [3,  'Van Hung8',   'Hoang',  'Operations Coordinator',             'Specialist','DIV-CS2',  'DEPT-CS2-OPS',  'EMP-CS2-002',  'specialist','2021-07-01'],
  [4,  'Thi Huyen',   'Phan',   'Operations Staff',                   'Staff',     'DIV-CS2',  'DEPT-CS2-OPS',  'EMP-CS2-002',  'staff',     '2022-07-01'],
  [5,  'Van Trong',   'Vu',     'Head of Medical',                    'Manager',   'DIV-CS2',  'DEPT-CS2-MED',  'EMP-CS2-001',  'manager',   '2020-07-01'],
  [6,  'Thi Nhuong',  'Dang',   'Senior Physician',                   'Specialist','DIV-CS2',  'DEPT-CS2-MED',  'EMP-CS2-005',  'specialist','2021-01-10'],
  [7,  'Van Tho',     'Bui',    'General Physician',                  'Specialist','DIV-CS2',  'DEPT-CS2-MED',  'EMP-CS2-005',  'specialist','2021-07-01'],
  [8,  'Thi Quy',     'Do',     'General Physician',                  'Specialist','DIV-CS2',  'DEPT-CS2-MED',  'EMP-CS2-005',  'specialist','2022-01-05'],
  [9,  'Van Thanh4',  'Ho',     'Specialist Physician (OB-GYN)',      'Specialist','DIV-CS2',  'DEPT-CS2-MED',  'EMP-CS2-005',  'specialist','2022-04-01'],
  [10, 'Thi Vy',      'Ngo',    'Medical Technologist',               'Specialist','DIV-CS2',  'DEPT-CS2-MED',  'EMP-CS2-005',  'specialist','2022-07-01'],
  [11, 'Van Luc2',    'Duong',  'Medical Assistant',                  'Staff',     'DIV-CS2',  'DEPT-CS2-MED',  'EMP-CS2-005',  'staff',     '2023-04-01'],
  [12, 'Thi Hoa6',    'Ly',     'Head Nurse',                         'Manager',   'DIV-CS2',  'DEPT-CS2-NURS', 'EMP-CS2-005',  'manager',   '2020-08-01'],
  [13, 'Van Cuong5',  'Nguyen', 'Registered Nurse (Senior)',          'Specialist','DIV-CS2',  'DEPT-CS2-NURS', 'EMP-CS2-012',  'specialist','2021-04-01'],
  [14, 'Thi Tuoi',    'Tran',   'Registered Nurse',                   'Specialist','DIV-CS2',  'DEPT-CS2-NURS', 'EMP-CS2-012',  'specialist','2021-07-01'],
  [15, 'Van Ha3',     'Le',     'Registered Nurse',                   'Specialist','DIV-CS2',  'DEPT-CS2-NURS', 'EMP-CS2-012',  'specialist','2022-01-05'],
  [16, 'Thi Gai',     'Pham',   'Enrolled Nurse',                     'Staff',     'DIV-CS2',  'DEPT-CS2-NURS', 'EMP-CS2-012',  'staff',     '2022-07-01'],
  [17, 'Van Minh5',   'Hoang',  'Enrolled Nurse',                     'Staff',     'DIV-CS2',  'DEPT-CS2-NURS', 'EMP-CS2-012',  'staff',     '2022-09-01'],
  [18, 'Thi Nga2',    'Phan',   'Nursing Assistant',                  'Staff',     'DIV-CS2',  'DEPT-CS2-NURS', 'EMP-CS2-012',  'staff',     '2023-04-01'],
  [19, 'Van Son4',    'Vu',     'Front Office Manager',               'Manager',   'DIV-CS2',  'DEPT-CS2-FRONT','EMP-CS2-002',  'manager',   '2020-09-01'],
  [20, 'Thi Tuyet2',  'Dang',   'Patient Registration Specialist',    'Specialist','DIV-CS2',  'DEPT-CS2-FRONT','EMP-CS2-019',  'specialist','2021-07-01'],
  [21, 'Van Duc4',    'Bui',    'Reception Staff',                    'Staff',     'DIV-CS2',  'DEPT-CS2-FRONT','EMP-CS2-019',  'staff',     '2022-07-01'],
  [22, 'Thi Them',    'Do',     'Reception Staff',                    'Staff',     'DIV-CS2',  'DEPT-CS2-FRONT','EMP-CS2-019',  'staff',     '2023-01-10'],
  [23, 'Van Khanh3',  'Ho',     'Billing Supervisor',                 'Leader',    'DIV-CS2',  'DEPT-CS2-BILL', 'EMP-CS2-019',  'leader',    '2021-01-10'],
  [24, 'Thi Hien3',   'Ngo',    'Billing Staff',                      'Staff',     'DIV-CS2',  'DEPT-CS2-BILL', 'EMP-CS2-023',  'staff',     '2022-07-01'],
  [25, 'Van Phong3',  'Duong',  'Chief Pharmacist',                   'Leader',    'DIV-CS2',  'DEPT-CS2-PHARM','EMP-CS2-002',  'leader',    '2021-02-01'],
  [26, 'Thi Tinh',    'Ly',     'Pharmacy Assistant',                 'Staff',     'DIV-CS2',  'DEPT-CS2-PHARM','EMP-CS2-025',  'staff',     '2022-07-01'],
  [27, 'Van Long7',   'Nguyen', 'Sterilization Supervisor',           'Leader',    'DIV-CS2',  'DEPT-CS2-STER', 'EMP-CS2-002',  'leader',    '2021-03-01'],
  [28, 'Thi Ngon',    'Tran',   'Sterilization Technician',           'Staff',     'DIV-CS2',  'DEPT-CS2-STER', 'EMP-CS2-027',  'staff',     '2022-07-01'],
  [29, 'Van Tin2',    'Le',     'Facility Supervisor',                'Leader',    'DIV-CS2',  'DEPT-CS2-FAC',  'EMP-CS2-002',  'leader',    '2021-04-01'],
  [30, 'Thi Hoa7',    'Pham',   'Facility Support Staff',             'Staff',     'DIV-CS2',  'DEPT-CS2-FAC',  'EMP-CS2-029',  'staff',     '2022-09-01'],
];

// ─── Build final arrays ───────────────────────────────────────────────────────

const hoEmployees: Employee[] = [
  ...hoExecRows, ...hoBMRows, ...hoHRRows, ...hoTechRows, ...hoOpsRows, ...hoFinRows, ...hoGovRows,
].map(mkHO);

const cs1Employees: Employee[] = cs1Rows.map(mkCS1);
const cs2Employees: Employee[] = cs2Rows.map(mkCS2);

export const EMPLOYEES: Employee[] = [...hoEmployees, ...cs1Employees, ...cs2Employees];

// Quick lookup maps
export const EMPLOYEE_BY_CODE = new Map<string, Employee>(
  EMPLOYEES.map((e) => [e.employeeCode, e])
);

export const EMPLOYEE_BY_ID = new Map<string, Employee>(
  EMPLOYEES.map((e) => [e.id, e])
);
