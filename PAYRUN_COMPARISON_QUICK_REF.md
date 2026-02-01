# Payrun Comparison - Quick Reference

## ✨ What's New

A complete **Payrun Comparison** feature that lets you analyze salary and deduction changes between any two payruns.

## 🎯 Key Features

### Compare Two Payruns
```
Select Payrun 1 → Select Payrun 2 → Click Compare
                ↓
        Analysis runs automatically
                ↓
        Detailed comparison table shown
```

### What Gets Compared

#### Salary Components
- Basic salary (amount & percentage change)
- HRA changes
- Allowances changes
- Gross salary total

#### Deductions
- PF (Provident Fund) differences
- ESI (Employee State Insurance) differences
- Tax differences
- Total deductions summary

#### Impact
- Net payable changes
- Employee status (NEW, REMOVED, MODIFIED, SAME)
- Percentage changes

### Summary Dashboard

Four summary cards show:
1. **Total Gross Difference** - Overall salary movement
2. **Total Deductions Difference** - Change in total deductions
3. **Total Net Difference** - Net payroll impact
4. **Changes Summary** - Employees added/modified/removed

## 📊 Detailed Comparison Table

Each employee row shows:
```
Name | Basic (with %) | Gross | Deductions | Net Payable | Status
     | Old → New      |       | PF|ESI|Tax |             |
```

### Color Coding
- 🟢 **Green** - Salary increases / Deduction decreases
- 🔴 **Red** - Salary decreases / Deduction increases
- 🔵 **Blue** - Modified employees
- ⚪ **Gray** - No changes

## 🔍 Understanding the Data

### Basic Salary Example
```
₹20,000 → ₹22,000 (+10%)

Meaning: 10% salary increase
```

### Deduction Example
```
Total Deductions: ₹2,000 → ₹2,200 (+₹200)

Meaning: Deductions increased by ₹200
```

### Net Impact
```
Net Payable: ₹18,000 → ₹19,800 (+₹1,800)

Meaning: Employee takes home ₹1,800 more
(Even if deductions increased, salary increase was more)
```

## 🚀 How to Use (3 Steps)

### Step 1: Open Comparison
```
Click "Payrun Comparison" in navigation menu
```

### Step 2: Select Payruns
```
- Choose First Payrun (Base comparison point)
- Choose Second Payrun (What you're comparing to)
```

### Step 3: Analyze Results
```
- Review summary cards (top)
- Check detailed table (middle)
- Review payrun summaries (bottom)
```

## 📈 What You Can Analyze

### 1. Salary Trends
- Who got raises (and how much)
- Salary increase percentages
- New vs existing employees

### 2. Deduction Changes
- How deductions changed
- Impact of tax adjustments
- Benefit contribution changes

### 3. Budget Impact
- Total payroll increase/decrease
- Cost of new hires
- Net monthly/yearly impact

### 4. Employee Changes
- New employees added
- Employees removed
- Salary modifications

### 5. Compliance
- Tax adjustments
- Statutory compliance changes
- Deduction accuracy

## 🎨 Quick Visual Guide

### Employee Status Badges
```
🟢 NEW      - Employee added in second payrun
🔴 REMOVED  - Employee was in first, not in second
🔵 MODIFIED - Salary/deductions changed
⚪ SAME     - No changes for this employee
```

### Data Interpretation
```
When you see:
✅ Column is green     = Positive change
❌ Column is red       = Negative change
➖ Percentage shown    = Rate of change
₹ Amount shown        = Absolute change
```

## 📋 Example Use Cases

### Case 1: Annual Increment Verification
```
"Did everyone get the 5% increment?"
→ Compare last two months of consecutive years
→ Check salary percentage changes
```

### Case 2: New Hire Onboarding
```
"How many new employees joined?"
→ Compare two months
→ Count NEW status entries
→ See new hire salaries
```

### Case 3: Budget Planning
```
"What's our payroll growth trend?"
→ Compare multiple month pairs
→ Track total gross/net differences
→ Plan future budgets
```

### Case 4: Compliance Check
```
"Are deductions calculated correctly?"
→ Compare consecutive months
→ Check deduction changes
→ Verify tax adjustments
```

## 🔐 Access Control

| Role | Can Use |
|------|:-------:|
| 👨‍💼 Admin | ✅ |
| 👩‍💼 HR | ✅ |
| 👔 Manager | ✅ |
| 👨‍💻 Employee | ❌ |

## ⚠️ Important Notes

### Comparison Rules
1. Can compare any two payruns (not just consecutive)
2. Employees only in one payrun show as NEW/REMOVED
3. All values compared in same currency (₹)
4. Percentages calculated from first payrun values

### Data Accuracy
- Compare PROCESSED or APPROVED payruns for accuracy
- DRAFT payruns may have incomplete data
- Ensure both payruns are complete before comparison

### Interpretation Tips
- Higher percentage ≠ Higher amount (check both)
- NEW employees inflate the growth percentage
- Compare like periods (same month, different years)

## 💡 Pro Tips

1. **Compare Consecutive Months**
   - See regular payroll patterns
   - Identify monthly variations

2. **Compare Same Month, Different Years**
   - See annual growth
   - Track inflation adjustments

3. **Compare Before/After Changes**
   - See policy impact
   - Analyze benefit changes
   - Verify implementation

4. **Export Frequently**
   - Keep records for audit
   - Share with finance team
   - Support budget discussions

## 🆘 Troubleshooting

| Issue | Solution |
|-------|----------|
| No payruns shown | Create payruns first |
| Can't compare | Select two different payruns |
| All zeros | Likely comparing same payrun |
| Missing employees | Employee not added to both |

## 📚 Related Guides

- **Payrun Management** - Create and manage payruns
- **Employee Management** - Manage employee data
- **RBAC System** - User roles and permissions
- **Payslip Generation** - Generate employee payslips

## 🎓 Learning Path

1. ✅ Create payruns first
2. ✅ Add employees to payruns
3. ✅ Process payruns
4. ✅ Compare payruns
5. ✅ Analyze results
6. ✅ Generate reports

## 🔗 Navigation

```
Home (Dashboard)
├── Payrun Management
│   ├── Create Payrun
│   ├── Add Employees
│   ├── Process Payrun
│   └── Approve & Lock
│
├── Payrun Comparison ← YOU ARE HERE
│   ├── Select Payruns
│   ├── View Comparison
│   └── Analyze Changes
│
└── Employee Management
    ├── View Employees
    ├── Add Employee
    └── Manage Details
```

---

**Quick Start**: Select 2 payruns → Click Compare → Analyze results  
**Time to Compare**: < 1 minute  
**Skill Level**: Beginner friendly  
**Last Updated**: February 1, 2026
