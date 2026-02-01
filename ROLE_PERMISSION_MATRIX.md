# Role Permission Matrix

## Feature Access by Role

### Employee Management
| Feature | Admin | HR | Manager | Employee |
|---------|:-----:|:--:|:-------:|:--------:|
| List all employees | ✅ | ✅ | ✅ | ❌ |
| View employee details | ✅ | ✅ | ✅ | View own only |
| Create employee | ✅ | ✅ | ❌ | ❌ |
| Update employee | ✅ | ✅ | ❌ | ❌ |
| Delete employee | ✅ | ❌ | ❌ | ❌ |
| Manage bank details | ✅ | ✅ | ❌ | ❌ |

### Payrun Management
| Feature | Admin | HR | Manager | Employee |
|---------|:-----:|:--:|:-------:|:--------:|
| Create payrun | ✅ | ✅ | ❌ | ❌ |
| View payruns | ✅ | ✅ | ✅ | ❌ |
| Add employees to payrun | ✅ | ✅ | ❌ | ❌ |
| Process payrun | ✅ | ✅ | ❌ | ❌ |
| Approve payrun | ✅ | ❌ | ✅ | ❌ |
| Lock payrun | ✅ | ❌ | ✅ | ❌ |

### Payroll Processing
| Feature | Admin | HR | Manager | Employee |
|---------|:-----:|:--:|:-------:|:--------:|
| Calculate salary | ✅ | ✅ | ❌ | ❌ |
| View salary details | ✅ | ✅ | ✅ | View own |
| Adjust deductions | ✅ | ✅ | ❌ | ❌ |
| Generate reports | ✅ | ✅ | ✅ | ❌ |

### Payslip & Documents
| Feature | Admin | HR | Manager | Employee |
|---------|:-----:|:--:|:-------:|:--------:|
| Generate payslips | ✅ | ✅ | ❌ | ❌ |
| View payslips | ✅ | ✅ | ✅ | View own |
| Export bank file (TXT) | ✅ | ✅ | ❌ | ❌ |
| Export bank file (CSV) | ✅ | ✅ | ❌ | ❌ |
| Download documents | ✅ | ✅ | ✅ | View own |

### Attendance Management
| Feature | Admin | HR | Manager | Employee |
|---------|:-----:|:--:|:-------:|:--------:|
| Mark attendance | ✅ | ✅ | ✅ | ❌ |
| View all attendance | ✅ | ✅ | ✅ | ❌ |
| View own attendance | ✅ | ✅ | ✅ | ✅ |
| Modify attendance | ✅ | ✅ | ❌ | ❌ |
| Generate reports | ✅ | ✅ | ✅ | ❌ |

### User & System Management
| Feature | Admin | HR | Manager | Employee |
|---------|:-----:|:--:|:-------:|:--------:|
| Register new users | ✅ | ❌ | ❌ | ❌ |
| Manage user roles | ✅ | ❌ | ❌ | ❌ |
| View system logs | ✅ | ❌ | ❌ | ❌ |
| Configure system | ✅ | ❌ | ❌ | ❌ |
| Change password | ✅ | ✅ | ✅ | ✅ |
| View profile | ✅ | ✅ | ✅ | ✅ |

## API Endpoint Access Control

### Authentication Endpoints
```
POST   /api/auth/login              Public (any user)
POST   /api/auth/register           Admin only
GET    /api/auth/me                 Authenticated users
GET    /api/auth/verify             Authenticated users
```

### Employee Endpoints
```
GET    /api/employees               All authenticated
GET    /api/employees/:id           All authenticated
POST   /api/employees               Admin, HR
PUT    /api/employees/:id           Admin, HR
DELETE /api/employees/:id           Admin only
```

### Payroll Endpoints
```
GET    /api/payroll/payruns         All authenticated
GET    /api/payroll/payruns/:id     All authenticated
POST   /api/payroll/payruns         Admin, HR
POST   /api/payroll/payruns/:id/add-employee     Admin, HR
POST   /api/payroll/payruns/:id/process          Admin, HR
POST   /api/payroll/payruns/:id/approve          Admin, Manager
POST   /api/payroll/payruns/:id/lock             Admin, Manager
```

### Attendance Endpoints
```
GET    /api/attendance/:employeeId/:month   All authenticated
POST   /api/attendance/mark                 Admin, HR, Manager
```

### Payslip Endpoints
```
GET    /api/payslip/:payrollId             All authenticated
POST   /api/payslip/generate               Admin, HR
```

### Bank File Generation
```
GET    /api/payroll/payruns/:payrunId/bank-transfer     Admin, HR
GET    /api/payroll/payruns/:payrunId/bank-transfer-csv Admin, HR
```

## UI Component Visibility by Role

### Navigation Bar Buttons
| Button | Admin | HR | Manager | Employee |
|--------|:-----:|:--:|:-------:|:--------:|
| Employees (module) | ✅ | ✅ | ❌ | ❌ |
| Payrun Management | ✅ | ✅ | ✅ | ❌ |
| Dashboard | ✅ | ✅ | ✅ | ✅ |
| Logout | ✅ | ✅ | ✅ | ✅ |

### Payrun Management Forms
| Form | Admin | HR | Manager | Employee |
|------|:-----:|:--:|:-------:|:--------:|
| Create Payrun | ✅ | ✅ | ❌ | ❌ |
| Add Employee | ✅ | ✅ | ❌ | ❌ |
| Process Button | ✅ | ✅ | ❌ | ❌ |
| Approve Button | ✅ | ❌ | ✅ | ❌ |
| Lock Button | ✅ | ❌ | ✅ | ❌ |

### Employee Management Forms
| Form | Admin | HR | Manager | Employee |
|------|:-----:|:--:|:-------:|:--------:|
| Create Employee | ✅ | ✅ | ❌ | ❌ |
| Edit Employee | ✅ | ✅ | ❌ | ❌ |
| Delete Employee | ✅ | ❌ | ❌ | ❌ |
| View All | ✅ | ✅ | ✅ | ❌ |

## Workflow State Transitions by Role

### Payrun Workflow
```
DRAFT (created by Admin/HR)
  ↓
DRAFT → PROCESSED (by Admin/HR)
  ↓
PROCESSED → APPROVED (by Admin/Manager only)
  ↓
APPROVED → LOCKED (by Admin/Manager only)
  ↓
LOCKED (Final state - ready for bank transfer)
```

### Who Can Move to Next State?
- **DRAFT** → **PROCESSED**: Admin, HR
- **PROCESSED** → **APPROVED**: Admin, Manager
- **APPROVED** → **LOCKED**: Admin, Manager

## Data Visibility Rules

### Employee Data
- **Admin**: Can see all employees' data
- **HR**: Can see all employees' data
- **Manager**: Can see employees in their reports (currently all)
- **Employee**: Can only see their own data

### Payroll Data
- **Admin**: Can see all payruns and entries
- **HR**: Can see all payruns and entries
- **Manager**: Can see all payruns and entries
- **Employee**: Cannot see any payroll data (except own payslip)

### Salary Information
- **Admin**: Can see all salary details
- **HR**: Can see all salary details
- **Manager**: Can see all salary details
- **Employee**: Can see only their own payslip

### Attendance Records
- **Admin**: Can see and modify all attendance
- **HR**: Can see and modify all attendance
- **Manager**: Can see and mark all attendance
- **Employee**: Can only view their own attendance

## Security Summary

### Password Protection
- All users: Can change their own password
- Admin only: Can reset other users' passwords

### Token Expiration
- All roles: 24-hour JWT token expiration
- Auto-logout on token expiration
- Re-login required after expiration

### Audit Trail (Future)
- All actions logged with timestamp
- User identification on every action
- Compliance reporting capabilities

## Legend

| Symbol | Meaning |
|--------|---------|
| ✅ | Full access |
| ❌ | No access |
| View own only | Can only view own data |
| View own | Limited to own records |

---

**Last Updated**: February 1, 2026  
**Version**: 1.0  
**Status**: Active
