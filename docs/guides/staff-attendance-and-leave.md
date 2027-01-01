---
id: staff-attendance-and-leave
title: Staff Attendance & Leave
description: Record staff attendance, set up yearly leave, decide on leave requests, and see how leave affects payroll.
keywords: [staff attendance, leave management, leave request, leave approval, leave types, paid leave, unpaid leave, payroll integration, staff HR, 4SCH]
sidebar_position: 13
---

# Staff Attendance & Leave

Record which staff members are at work, set how much paid leave they get, and decide leave requests.

---

## Daily Staff Attendance {#daily-staff-attendance}

1. Go to **Personnel management → Staff Attendance**
2. Choose the date
3. Tick one or more people and click **Mark**
4. Choose the status and submit

| Status | What it means |
|---|---|
| **Present** | Full working day |
| **Absent** | Not at work. A leave entry is created for that day |
| **Half Day** | Present in the first or the second half. Counts as half a day |

You can add a reason, such as "Came late". Use **Mark as Holiday** for the whole day and **Clear** to undo a mark. Switch to **Monthly** to see the whole month.

In the staff app, use **Academics → Attendance → Add Staff Attendance**. Staff see their own record under **My Attendance**.

If your staff punch in themselves, read [QR Staff Attendance](./qr-staff-attendance.md).

![The Staff Attendance page for one day, with the status of each staff member and an Update button](/img/guides/staff-attendance.webp)

---

## Setting Up Leave {#setting-up-leave-types}

4SCH has two kinds of leave for staff:

- **CL (Casual Leave)** is paid
- **LWP (Leave Without Pay)** is deducted from the salary

Staff only ask for leave. 4SCH decides how many days are CL and how many are LWP, from the rules you set.

1. Go to **Settings → System Settings → Leave Settings**. The rules are for one session year
2. Enter how many CL days staff get in a year
3. Choose how CL is given: **Every month**, in equal parts, or **All at the start**
4. For monthly CL, choose whether unused days expire at the end of the month
5. If you like, set the most CL days a person can use in one month
6. Choose whether CL left at the end of the year is carried forward
7. Select your weekly days off
8. Save

Holidays and weekly days off inside a leave are not counted. Someone who joins during the year gets a part of the yearly CL.

:::tip Set this up before the session year starts
Parents can't ask for [student leave](./student-leave.md) either until the leave settings for the session year are saved.
:::

![The Leave Settings page with the yearly leave and what happens to unused leave](/img/guides/leave-settings.webp)

---

## Asking for Leave

On the website, go to **Personnel management → Leave → Apply Leave**. In the staff app, go to **Academics → Leave → Apply Leave**.

1. Choose the first and last day
2. For each day, choose full day, first half or second half
3. Enter a reason, and attach a file if you have one
4. Submit

You see an estimate of how much will be CL and how much LWP. The final split is set when the leave is approved. To change a pending request, delete it and send a new one. You can't ask for past dates.

**Leave Report** shows your balance: CL available now, CL used, LWP days and CL that lapsed, month by month.

<img className="phone-picture" src={require('@site/static/img/guides/staff-leave-apply.webp').default} alt="The Apply Leave form in the staff app with the reason, the dates and Upload file" width="300" />

---

## Approving or Rejecting Leave {#approving-or-rejecting-leave}

1. Go to **Personnel management → Staff Leave → Staff Leave**, or **Leave → Staff Leave** in the staff app
2. Open the request and check the dates, the reason and the **Counted as** column
3. Set it to **Approved** or **Rejected**

The staff member gets a notification.

Click **Create Leave** to add leave for someone, including past dates. This is not possible for a month whose salary is already paid.

![The Staff Leave list with dates, reason and how each leave is counted](/img/guides/staff-leave.webp)

---

## Troubleshooting

### Someone Has LWP but Still Has CL for the Year

If CL is given every month, only the days given so far can be used. There may also be a monthly maximum.

### I Can't Mark Someone Present

They have approved leave for that day or half day. Change the leave first.

### Staff Can't Ask for Leave

Check that **Leave Settings** exist for the current session year and that it has not ended.

---

## Related Reading

- [Payroll](./payroll.md)
- [Holidays](./holidays.md)
- [Attendance Reports](./attendance-reports.md)
