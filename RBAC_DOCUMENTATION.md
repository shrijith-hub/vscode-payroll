# Role-Based Access Control (RBAC) Implementation

## Overview
This payroll system now implements a comprehensive Role-Based Access Control system using JWT authentication and role-based route protection.

## User Roles

### 1. **ADMIN**
- **Full system access**
- Can create, read, update, delete employees
- Can create payrun, add employees to payrun
- Can process, approve, and lock payrun
- Can generate bank transfer files
- Can register new users
- Can access all modules

### 2. **HR (Human Resources)**
- Create and manage employees
- Create new payruns
- Add employees to payruns
- Process payruns (calculate LOP, finalize amounts)
- Generate bank transfer files (TXT and CSV)
- View all payrun data
- Mark and manage attendance
- **Cannot**: Approve or lock payruns, delete employees, register new users

### 3. **MANAGER**
- Approve processed payruns
- Lock approved payruns
- View payrun data
- View employee data
- Mark attendance
- **Cannot**: Create payruns, modify employee records, generate bank files

### 4. **EMPLOYEE**
- View own data (read-only)
- View own payslips
- **Cannot**: Access payroll data, manage employees, create payruns

## Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@payroll.com | password |
| HR | hr@payroll.com | password |
| Manager | manager@payroll.com | password |
| Employee | employee@payroll.com | password |

## Technical Implementation

### Backend

#### 1. **Database Schema (Employee Model)**
```javascript
- employeeId: Unique identifier
- name: Full name
- email: Email address (login credential)
- password: Hashed password (bcryptjs)
- role: User role (ADMIN, HR, MANAGER, EMPLOYEE)
- department: Department name
- designation: Job title
- status: Account status (ACTIVE, INACTIVE, ON_LEAVE)
- bankDetails: Bank information for payroll
```

#### 2. **Authentication Flow**
- User submits email and password
- Backend verifies credentials against hashed password
- JWT token is generated with user info and role
- Token is valid for 24 hours
- Token is sent to frontend and stored in localStorage

#### 3. **Authorization Middleware**
```javascript
verifyToken - Checks if JWT token is valid
checkRole(allowedRoles) - Checks if user has required role
```

#### 4. **Protected Routes**
All API routes are protected with `verifyToken` middleware.
Sensitive operations require additional role checks:

```
POST /api/auth/login              - Public
POST /api/auth/register           - ADMIN only
GET /api/employees                - All authenticated users
POST /api/employees               - ADMIN, HR
PUT /api/employees/:id            - ADMIN, HR
DELETE /api/employees/:id         - ADMIN only

POST /api/payroll/payruns         - ADMIN, HR
POST /api/payroll/payruns/:id/add-employee  - ADMIN, HR
POST /api/payroll/payruns/:id/process       - ADMIN, HR
POST /api/payroll/payruns/:id/approve       - ADMIN, MANAGER
POST /api/payroll/payruns/:id/lock          - ADMIN, MANAGER
GET /api/payroll/payruns/:payrunId/bank-transfer     - ADMIN, HR
GET /api/payroll/payruns/:payrunId/bank-transfer-csv - ADMIN, HR

POST /api/attendance/mark         - ADMIN, HR, MANAGER
GET /api/attendance/:employeeId/:month - All authenticated users
```

### Frontend

#### 1. **Login Component**
- Email and password form
- Stores JWT token in localStorage
- Redirects to dashboard on success

#### 2. **API Interceptor**
```javascript
- Automatically adds Authorization header to all requests
- Detects 401 responses and redirects to login
- Refreshes token on demand
```

#### 3. **Protected Routes (App.jsx)**
- Different UI components visible based on user role
- Navigation buttons shown/hidden based on permissions
- User info and role displayed in header

#### 4. **Logout**
- Clears token from localStorage
- Removes Authorization header
- Redirects to login page

## Security Features

1. **Password Hashing** - bcryptjs with salt rounds=10
2. **JWT Tokens** - 24-hour expiration
3. **Role-Based Authorization** - Fine-grained access control
4. **Token Validation** - Every request validates JWT
5. **Account Status Checking** - Only ACTIVE accounts can login
6. **Automatic Logout** - Invalid/expired tokens trigger re-authentication

## Setting Up Initial Users

Run the seed script to create demo users:
```bash
cd backend
node seedUsers.js
```

This creates 4 users with different roles for testing.

## API Response Format

### Successful Login
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "...",
    "email": "admin@payroll.com",
    "name": "Admin User",
    "role": "ADMIN",
    "employeeId": "EMP001",
    "department": "Management"
  }
}
```

### Authorization Error
```json
{
  "error": "Forbidden - insufficient permissions"
}
```

### Authentication Error
```json
{
  "error": "Invalid or expired token"
}
```

## Future Enhancements

1. **Password Reset** - Implement forgot password flow
2. **OTP Verification** - Add two-factor authentication
3. **Audit Logging** - Track all user actions
4. **Permission Granularity** - More fine-grained permissions per action
5. **Session Management** - Track active sessions, device management
6. **SSO Integration** - OAuth/OIDC for enterprise SSO

## Environment Variables

Add to `.env` in backend:
```
MONGODB_URI=mongodb://localhost:27017/payroll_db
JWT_SECRET=your-secret-key-here
```

If not set, defaults to:
- JWT_SECRET: "your-secret-key"
- MONGODB_URI: "mongodb://localhost:27017/payroll_db"
