---
id: accountant-guide
title: Accountant Guide
description: How accountants and bursars use 4SCH to create fees, collect and check payments, record expenses and income, and run payroll.
keywords: [school accountant, bursar guide, fee management, payment processing Nigeria, financial reports, Naira transactions, school finance, 4SCH accounting, Nigerian school fees]
sidebar_position: 6
---

# Accountant Guide

This guide is for the person who sets up fees, collects payments and follows the school's money.

:::note How accountants get access
**Accountant** is a role your School Admin creates under **Role & Permission**. What you see depends on the permissions in that role. If a page described here is missing, ask your School Admin.
:::

Sign in at [ng.4sch.com/login](https://ng.4sch.com/login) with your email, password and **School Code**. The menus for this guide are under **Institutional finance**.

---

## Your Regular Work

| When | What to do |
|---|---|
| Every day | Record cash and cheques. Check payments **Under Review** |
| Every week | Follow unpaid fees. Update cheques that cleared or bounced |
| Every month | Pay salaries. Enter expenses. Compare 4SCH with your bank statement |
| Every term | Create the new fees. Review the income and expense reports |

---

## Fee Structure Management {#fee-structure-management}

### Step 1: Create Fee Types

Go to **Institutional finance → Fees → Fees Type** and add a name for everything you charge, such as Tuition, Exam Fee or Uniform.

![The list of fee types with name and description](/img/guides/fees-type.webp)

### Step 2: Create the Fee

<Video id="fees-02" />

1. Go to **Institutional finance → Fees → Manage Fee**
2. Enter a **Prefix Name**, for example "First Term 2026/2027". The class name is added to it
3. Select one or more **Classes**
4. Under **Compulsory Fees**, add the fee types and amounts
5. Enter the **Due Date** and the **Due Charges** for late payment, as a percentage or an amount. Enter 0 if you don't charge for late payment
6. To allow part payments, enable **Fees Installment** and enter each installment's name, due date, amount and late charge
7. Under **Optional Fees**, add things parents can choose, such as an excursion
8. Click **Submit**

Optional fees have no installments and no late charges.

:::caution Check before parents pay
Once someone has paid, changing a fee is difficult. Check the amounts and dates before you tell parents.
:::

![The Manage Fee page with the form for a new fee](/img/guides/admin-manage-fee.webp)

---

## Payment Processing {#payment-processing}

### Collecting Cash or a Cheque

1. Go to **Institutional finance → Fees → Student Fees**
2. Choose the fee at the top and find the student. The three boxes show the total, collected and pending fees
3. Click the action button at the end of the student's row and choose **Compulsory Fees** or **Optional Fees**

![Student Fees: totals, filters and the action menu with Compulsory Fees, Optional Fees and Receipt](/img/guides/student-fees.webp)

For **compulsory fees**, the payment box is next to the student's details, or below them on a phone:

1. Choose **Cash** or **Cheque**. For a cheque, enter the number
2. Check the **Collection Date** and the **Amount to Collect**. If the fee has installments, the next one is filled in for you
3. Click **Collect fees**

![The payment page: what is paid and pending, and the Process Payment box](/img/guides/collect-payment.webp)

If the parent pays an installment and gives more than its amount, the extra is recorded as an **advance** towards the next installments.

### Online Payments

Online payments are recorded by themselves when the gateway confirms them. Follow them under **Fees Transaction Logs**, where the status is **Pending**, **Succeed** or **Failed**.

If a parent has paid but the log says pending, wait a few minutes. If it stays pending, compare the payment ID with your account at Paystack, Flutterwave, Stripe or Razorpay.

### Manual Payments, Cheques and Relief

These have their own page: [Fee Relief, Manual Payments & Cheques](./fee-relief-and-manual-payments.md).

---

## Fee Receipts {#invoice-management}

4SCH does not send separate invoices. The fee you create is what the parent sees in the app, with the amount and due date.

After a payment, open the student in **Student Fees** to download the **receipt**. Parents can download it in the app too.

---

## Managing Outstanding Fees {#managing-outstanding-fees}

- In **Student Fees**, set **Status** to **Unpaid** or **Partial Paid** to see who still owes
- Send a notification to **Over Due Fees** under **Communication & media → Notification**
- Switch on automatic fee reminders under **Settings → System Settings → Reminders**. See [Reminders & WhatsApp](./reminders-and-whatsapp.md)

The School Admin's dashboard also lists **Fees Over Due**. From there, the admin can deactivate a student's account. Agree with your school's leadership before anyone does this.

---

## Expenses, Income and Payroll

- [Expense Management](./expense-management.md)
- [Income & Financial Summary](./income-and-financial-summary.md)
- [Payroll](./payroll.md)

---

## Financial Reports {#financial-reports}

| Question | Where to look |
|---|---|
| Who has paid this fee | **Institutional finance → Fees → Student Fees** |
| What did we spend this month | **Reports → Expense Report** |
| What did we receive this month | **Reports → Income Report** |
| Did we end the year with more than we spent | **Reports → Financial Summary Report** |

Use the export button on a list to open it in a spreadsheet.

![The Expense Report with the totals and the list of expenses](/img/guides/report-expense.webp)

### Comparing With the Bank

4SCH has no bank statement import. Export the income list and the fee transactions for the month, and compare them with your statement. Look out for cheques still under review, gateway charges, and payouts that arrive a day or more later.

---

## Troubleshooting

### A Student Does Not Appear in the Fee List

Check the class section and session year. The fee must include the student's class.

### I Can't Record a Payment

A cheque or manual payment for that student is still **Under Review**. Decide that one first.

### A Late Charge Was Added

The due date had passed when the payment was made. The charge comes from the fee's **Due Charges**.

---

## Related Reading

- [Learn 4SCH by Video](../intro/learn-by-video.md#accountant-or-bursar)
- [Fee Relief, Manual Payments & Cheques](./fee-relief-and-manual-payments.md)
- [School Admin Guide](./school-admin.md)
- [Subscription Billing](./subscription-billing.md)
