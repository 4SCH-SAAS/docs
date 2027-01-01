---
id: payroll
title: Payroll Processing
description: "Run monthly staff payroll in 4SCH: allowances, deductions, unpaid leave, net salary and payslips."
keywords: [payroll, staff salary, payslip, allowances, deductions, monthly payroll, school accounting, payroll components, payroll Nigeria, 4SCH]
sidebar_position: 12
---

# Payroll

Payroll works out each person's net salary for a month from their basic salary, allowances, deductions and unpaid leave.

---

## One-Time Setup: Salary Components {#one-time-setup-salary-components}

1. Go to **Institutional finance → Payroll → Payroll Settings**
2. Choose **Allowances** or **Deductions**
3. Enter a name, for example "House Allowance" or "Pension"
4. Choose **Fixed** or **Percentage** and enter the value
5. Click **Submit**

Then open each staff member or teacher and set the **Salary**, and the allowances and deductions that apply to them.

![The Payroll Settings form for an allowance or a deduction, as a fixed amount or a percentage](/img/guides/payroll-settings.webp)

---

## Monthly: Generating Payroll {#monthly-generating-payroll}

Before you start, finish staff attendance for the month and decide all pending leave requests.

1. Go to **Institutional finance → Payroll → Manage Payroll**
2. Select the month and click **Search**
3. Check the table

| Column | Meaning |
|---|---|
| **Basic Salary** | From the staff member's form |
| **Taken Leaves** | All leave days in the month |
| **Paid leave (CL)** | Days covered by Casual Leave |
| **LWP** | Leave without pay |
| **Salary Deduction** | The amount taken off for LWP |
| **Allowances** and **Deductions** | From the staff member's form |
| **Net Salary** | What you pay. You can correct it before you submit |

4. Tick the staff you are paying, enter the **Date** and click **Submit**

Submitting marks the month as paid, records the salary as an expense, and notifies the staff member. 4SCH does not send money. You still pay through your bank.

:::note A paid month is locked
Leave and absences in a month that is already paid can't be changed. To correct a mistake, delete that person's payroll entry, make the correction, and submit it again.
:::

![Manage Payroll for one month, with salary, leaves, allowances and deductions for each staff member](/img/guides/payroll.webp)

---

## Payslips

- Staff open **Payroll Slips** on the website, or **Payroll → My Payroll Slips** in the staff app, and download the PDF
- The person who runs payroll can open each slip from **Manage Payroll**

Staff can also see their **Allowances & Deductions** in the app.

![The payslips of one staff member with basic and net salary for each month](/img/guides/payroll-slips.webp)

---

## Troubleshooting

### The Net Salary Is Lower Than Expected

Look at **LWP** and **Salary Deduction**. Days beyond the available Casual Leave are deducted. An absence marked in staff attendance counts as leave.

### A Staff Member Is Missing

Check that the account is active and that the joining date is not after the month you selected.

### The Leave Numbers Look Wrong

Check **Settings → System Settings → Leave Settings** for that session year. See [Staff Attendance & Leave](./staff-attendance-and-leave.md).

---

## Related Reading

- [Staff Attendance & Leave](./staff-attendance-and-leave.md)
- [Expense Management](./expense-management.md)
