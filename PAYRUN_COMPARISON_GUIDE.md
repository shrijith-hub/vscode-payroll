# Payrun Comparison Feature

## Overview
The Payrun Comparison feature allows you to compare salary and deduction changes between two payruns (e.g., January vs February). This helps track payroll trends, identify salary changes, and analyze deduction variations.

## Features

### 1. **Payrun Selection**
- Select two payruns to compare
- View quick stats for each payrun (status, number of employees)
- Compare any two payruns regardless of order

### 2. **Comparison Metrics**

#### Summary Cards
- **Total Gross Difference** - Overall salary increase/decrease
- **Total Deductions Difference** - Change in total deductions
- **Total Net Difference** - Impact on employee take-home pay
- **Changes Summary** - Count of added, modified, and removed employees

#### Employee-Level Details
For each employee, the comparison shows:
- **Basic Salary Changes**
  - Previous and current amount
  - Absolute difference (₹)
  - Percentage change (%)

- **Earnings Components**
  - HRA (House Rent Allowance)
  - Allowances
  - Gross salary total

- **Deduction Components**
  - PF (Provident Fund) changes
  - ESI (Employee State Insurance) changes
  - Tax changes
  - Total deductions

- **Net Payable**
  - Employee's take-home salary
  - Change from previous payrun

### 3. **Status Indicators**
Each employee shows one of four statuses:
- **NEW** - Employee added in the second payrun
- **REMOVED** - Employee was in first payrun but not in second
- **MODIFIED** - Employee exists in both but salary/deductions changed
- **SAME** - Employee exists in both with no changes

### 4. **Color-Coded Changes**
- **Green** - Increases (more salary, less deductions)
- **Red** - Decreases (less salary, more deductions)
- **Blue** - Modified
- **Gray** - No change

## How to Use

### Step 1: Navigate to Payrun Comparison
```
Click "Payrun Comparison" button in the navigation menu
(Only visible to Admin, HR, and Manager roles)
```

### Step 2: Select Payruns to Compare
```
1. Select "First Payrun (Base)" - This is the starting point
2. Select "Second Payrun (Compare)" - This is what you're comparing to
3. The system will show employee count for each payrun
```

### Step 3: Click "Compare Payruns"
```
The system will:
- Fetch full details of both payruns
- Calculate all differences
- Identify employee changes (new, removed, modified)
- Generate comparison report
```

### Step 4: Analyze Results
```
Summary Cards (at top):
- Overview of total changes
- Employee movement statistics
- Net payroll impact

Detailed Table:
- Employee-by-employee comparison
- All salary components
- All deductions
- Net payable differences
- Status for each employee

Summary Boxes (at bottom):
- Individual payrun details
- Overall change summary
```

## Interpreting the Data

### Basic Salary Change Example
```
Employee: John Doe
Basic Salary: ₹20,000 → ₹22,000
Change: +₹2,000 (10%)

Interpretation: John got a 10% salary increase (₹2,000 more)
```

### Deduction Change Example
```
PF: ₹1,800 → ₹1,980
ESI: ₹0 → ₹75

Interpretation: John's PF increased by ₹180, ESI added ₹75
Total deduction increase: ₹255
```

### Net Payable Impact
```
Net Payable: ₹18,200 → ₹19,945
Difference: +₹1,745

Interpretation: Despite higher deductions, John's take-home increased by ₹1,745
due to the salary increase
```

## Key Insights You Can Derive

### 1. **Salary Trends**
- Identify which employees received salary increases
- Calculate average salary change percentage
- Track inflation/cost-of-living adjustments

### 2. **Deduction Analysis**
- See changes in statutory deductions
- Identify tax adjustments
- Monitor benefit contributions

### 3. **Payroll Impact**
- Calculate total payroll increase/decrease
- Understand budget impact
- Plan for future payruns

### 4. **Employee Movements**
- Track new hires
- Identify employees who left
- Monitor team composition changes

### 5. **Compliance Monitoring**
- Verify deductions are correct
- Check tax adjustments
- Ensure statutory compliance

## Color Coding Reference

### Cell Background Colors
| Color | Meaning |
|-------|---------|
| Blue (50) | Earnings components |
| Green (50) | Gross salary section |
| Red (50) | Individual deductions |
| Red (100) | Total deductions |
| Orange (50) | Deduction changes |
| Purple (50-100) | Net payable |

### Text Colors
| Color | Meaning |
|-------|---------|
| Green | Positive change (increase in salary, decrease in deductions) |
| Red | Negative change (decrease in salary, increase in deductions) |
| Gray | No change |
| Blue | Modified status |

## Example Comparison Scenario

### Scenario: January vs February Comparison

```
Summary:
├─ Total Gross Difference: +₹245,000 (2.5% increase)
├─ Total Deductions Difference: +₹18,500 (1.2% increase)
├─ Total Net Difference: +₹226,500 (2.3% increase)
└─ Changes:
   ├─ Employees Added: 2
   ├─ Employees Modified: 5
   └─ Employees Removed: 0

Top Changes:
- Priya Sharma: +₹15,000 (promotion)
- Rajesh Kumar: +₹8,500 (annual increment)
- New Employee #1: +₹25,000
- New Employee #2: +₹20,000
```

### What This Tells You
1. Payroll grew by ₹226,500 (2.3%)
2. Two new employees joined
3. Five existing employees got raises
4. Deductions increased slightly (likely due to higher PF on increased salary)
5. Net impact is positive for all employees

## Tips for Best Results

### 1. **Choose Logical Pairs**
- Compare consecutive months to see regular patterns
- Compare same month in different years for year-over-year analysis
- Compare before/after policy changes to see impact

### 2. **Check Employee Status**
- NEW employees will show everything as an increase
- REMOVED employees will show everything as a decrease
- This is expected and normal

### 3. **Look for Anomalies**
- Unexpected deduction changes
- Salary decreases without explanation
- Employees with identical changes (possible bulk update)

### 4. **Use for Planning**
- Identify sustainable salary levels
- Plan for deduction increases
- Budget for headcount changes

## Limitations

1. **Employees in Only One Payrun**
   - Shows as NEW or REMOVED (completely)
   - Compare values show 0 for the missing payrun

2. **Same Data for Same Payrun**
   - All differences show 0%
   - Status shows SAME for all employees

3. **Payrun Status**
   - Can compare payruns in any status (DRAFT, PROCESSED, etc.)
   - Ensure both payruns are finalized for accurate comparison

## Role-Based Access

| Role | Can Access |
|------|:----------:|
| Admin | ✅ |
| HR | ✅ |
| Manager | ✅ |
| Employee | ❌ |

## Troubleshooting

### No Payruns Shown
- **Cause**: No payruns created yet
- **Solution**: Create payruns in Payrun Management first

### Comparison Not Working
- **Cause**: Invalid payrun selection
- **Solution**: Select two different payruns

### All Values Zero
- **Cause**: Comparing same payrun
- **Solution**: Select two different payruns

### Missing Employees
- **Cause**: Employees weren't added to both payruns
- **Solution**: This is expected; shows as NEW/REMOVED

## Future Enhancements

1. **Visual Charts**
   - Bar charts showing salary trends
   - Pie charts for deduction breakdown
   - Line graphs for multi-payrun trends

2. **Export Reports**
   - PDF comparison report
   - Excel file with detailed breakdowns
   - Email comparison summaries

3. **Filtering & Sorting**
   - Filter by salary change range
   - Sort by highest/lowest changes
   - Filter by employee department

4. **Advanced Analytics**
   - Multiple payrun comparison (3+ payruns)
   - Department-wise analysis
   - Year-over-year trends

5. **Alerts & Recommendations**
   - Flag unusual changes
   - Suggest adjustments
   - Compliance warnings

## Related Features

- [Payrun Management](PAYRUN_MANAGEMENT.md) - Create and manage payruns
- [Employee Management](EMPLOYEE_MANAGEMENT.md) - Manage employee records
- [RBAC System](RBAC_DOCUMENTATION.md) - Role-based access control

---

**Last Updated**: February 1, 2026  
**Version**: 1.0
