---
id: school-admin
title: School Administrator Guide
description: How School Admins set up and run a school in 4SCH, from classes and people to fees, exams and settings.
keywords: [school administration, school management system, Nigerian schools, student enrollment, fee management, timetable creation, academic sessions, 4SCH admin guide, school software Nigeria]
sidebar_position: 1
---

# School Admin Guide

This guide follows the menu you see when you sign in to the website as **School Admin**. Each section is short and links to a full page when there is one.

<Video id="setup-02" />

:::note Your menu may look different
Some menu items appear only if your plan includes them, or if your role has permission. If something is missing, check **Subscription & Plans** first, then **Role & Permission**.
:::

---

## Signing In

1. Open [ng.4sch.com/login](https://ng.4sch.com/login), or click **Sign in** on [4sch.com](https://4sch.com) and choose **as staff or teacher**
2. Enter your email address, your password and your **School Code**
3. Click **Sign in**

![The sign-in page with the School Code, email and password fields](/img/guides/sign-in.webp)

If you forgot your password, click **Forgot password?** and follow the link in the email. With **Two Factor Verification** switched on for your account, you also enter a code we send by email.

At the top of every page you can search for any page or setting, change the session year and term you are viewing, choose the language, and switch between light and dark mode.

![The dashboard with totals for teachers, students, guardians, classes and streams, and the menu on the left](/img/guides/admin-dashboard.webp)

---

## Setting Up a New School

Do these steps in order. Each one needs the one before it.

| Step | Where | What to do |
|---|---|---|
| 1 | **Settings → System Settings → General Settings** | Enter the school's name, contacts, logo and time zone |
| 2 | **Settings → System Settings → Session Year** | Create the school year and make it the default |
| 3 | **Academic management → Academics**: **Medium**, **Section**, **Shift**, **Stream**, **Semester** | Create the building blocks you need |
| 4 | **Academic management → Academics → Subject** | Add the subjects |
| 5 | **Academic management → Academics → Class** | Create classes with their sections |
| 6 | **Academic management → Academics → Syllabus** | Create a syllabus for each subject of the class |
| 7 | **Academic management → Academics → Class Subject** | Give each class its core and elective subjects |
| 8 | **Academic management → Teacher → Manage Teacher** | Add the teachers |
| 9 | **Academic management → Academics → Class Section & Teachers** | Choose class teachers and subject teachers |
| 10 | **Academic management → Students** | Add students and their guardians |
| 11 | **Institutional finance → Fees**, **Schedule & attendance → Timetable**, **Exam & performance** | Set up the rest |

**Step 2, session year.** Give the year a name and enter its first and last day.

![The Session Years page with the form for a new year and the list of years](/img/guides/admin-session-year.webp)

**Step 5, classes.** Enter the class name and tick its sections.

![The Class page with the class name, shift, stream and sections](/img/guides/admin-class.webp)

**Step 6, syllabus.** Select the class. For a new class every subject is ticked, so untick the ones it does not take, then click **Save Syllabuses**. A subject without a syllabus can't be added to the class.

**Step 9, teachers.** Each row shows the class teacher and the teacher of every subject. Click the pencil to change them.

![The Class Section and Teachers page with class teachers and subject teachers](/img/guides/admin-class-teachers.webp)

See [Session Year Setup](./session-year-calendar-setup.md) and [Teacher Subject Assignment](./teacher-subject-assignment.md).

---

## User Management {#user-management}

### Students

| Page | What it does |
|---|---|
| **Students Admission** | Adds one student with their guardian. If the guardian already has a child in the school, search for their email so that both children are in one account |
| **Admission Inquiries** | Shows applications from your school website. Accept or reject them and assign a class section |
| **Student Details** | Lists, edits, activates and deactivates students. When a student leaves, choose **Inactive**. **Delete** removes the student with all marks, attendance and payments for good |
| **Add Bulk Data** | Adds many students from a file. See [Data Import & Export](../reference/data-import-export.md) |
| **Guardian** | Lists and edits guardians |
| **Assign Roll Number** | Numbers the students of a section by first or last name |
| **Upload Profile Images** | Adds pictures for many students and guardians on one page |
| **Assign Elective Subject** | Chooses elective subjects for students |
| **Transfer student** | Moves students to another section in the current session year. Each one gets the next roll number there. Elective subjects stay when the class is the same; in a different class, choose them again |
| **Promote students** | Moves students to their next class and session year |
| **Students reset password** | Lists students who asked for a new password |

On **Students Admission**, choose the class section first, then fill in the student's details and the guardian's details further down.

<Video id="students-01" />

![The Students Admission form with the GR number, class section, status and personal details](/img/guides/admin-admission.webp)

:::note Accepted applicants start as inactive
After you accept an application, open **Student Details** and activate the student. Active students count towards your subscription.
:::

### Teachers and Staff

- **Academic management → Teacher → Manage Teacher** adds teachers. **Bulk Upload** adds many from a file
- **Personnel management → Staff Management → Staff** adds other staff and gives them a role
- **Personnel management → Staff Management → Role & Permission** decides what each role can see and do. See [Roles & Permissions](../reference/roles-permissions.md)

<Video id="staff-01" />

<Video id="staff-04" />

You can set each person's salary, allowances, deductions and staff shift on their form.

When someone leaves, **deactivate** the account. This keeps their records. New users get their sign-in details by email. Ask everyone to change the first password.

![The list of teachers with contact details and qualification](/img/guides/teachers-list.webp)

### Promoting Students at the End of the Year

1. Create the new session year first
2. Go to **Academic management → Students → Promote students**
3. Choose the current class section, then the new session year and class section
4. For each student, set the result (pass or fail) and whether they continue or leave
5. Click **Save changes**

![The Promote students page with the current session on the left and the next session on the right](/img/guides/admin-promote.webp)

---

## Timetable and Attendance

- **Timetable**: build it by hand or let 4SCH do it. See [Automatic Timetable](./timetable.md)
- **Online Class**: see [Online Classes](./online-classes.md)
- **Attendance**: **View Attendance** and **Month Wise**. Class teachers add and correct attendance. See [Attendance Reports](./attendance-reports.md)
- **Student Entry & Exit**: see [gate scanning](./student-entry-exit.md)
- **Student Leave**: see [Student Leave](./student-leave.md)
- **Holiday**: see [Holidays](./holidays.md)

---

## Lessons, Assignments and Exams

- [Lessons & Topics](./lessons-and-topics.md) and [Assignments](./assignments.md)
- [Offline Exams](./offline-exams.md), [Online Exams](./online-exams.md) and [Continuous Assessment](./continuous-assessment.md)
- [Result Assessment](./result-assessment.md) for one final result per student, with a report card

---

## Fee Management {#fee-management}

1. **Fees Type**: create the names, for example Tuition, Exam Fee, School Bus
2. **Manage Fee**: put fee types together for one or more classes, with amounts, due date, late charges and installments
3. **Student Fees**: collect cash and cheques, check payments and print receipts
4. **Optional Fee**: see who chose optional fees
5. **Relief**: give a discount or waiver
6. **Fees Transaction Logs**: follow online payments

On **Manage Fee** you choose the classes, then add each fee type with its amount.

![The Manage Fee page with classes, compulsory fees, due date and late charges](/img/guides/admin-manage-fee.webp)

The full steps are in the [Accountant Guide](./accountant.md) and in [Fee Relief, Manual Payments & Cheques](./fee-relief-and-manual-payments.md).

### Payment Gateway Setup {#payment-gateway-setup}

1. Go to **Settings → System Settings → Payment Settings**
2. Choose your **Currency**
3. Enter the keys from **Paystack**, **Flutterwave**, **Stripe** or **Razorpay**, and enable the one you use
4. Copy the webhook URL shown on the page into your account with the provider
5. Submit, then test with a small payment

You can also enable **Manual Payment**. See [Integrations](../reference/integrations.md).

---

## Staff, Leave and Payroll

- [Staff Attendance & Leave](./staff-attendance-and-leave.md) and [QR Staff Attendance](./qr-staff-attendance.md)
- [Payroll](./payroll.md)
- [Tasks](./tasks.md)

---

## Communication & Announcements {#communication--announcements}

The **Communication & media** menu has the student diary, notifications, announcements, sliders and gallery. See [Student Diary, Announcements & Notifications](./diary-and-announcements.md), [Gallery Management](./gallery-management.md) and [Reminders & WhatsApp](./reminders-and-whatsapp.md).

---

## Transportation Management {#transportation-management}

Set up vehicles, pickup points, routes and drivers, then assign people to a bus. See [Transportation](./transportation.md).

---

## Certificates and ID Cards

- [Certificates](./certificates.md) for students and staff
- **ID Card Settings**: choose the layout, colours, fields and QR code. Then print from **Student ID Card** or **Staff ID Card**

---

## Reports & Analytics {#reports-analytics}

| Report | What you see |
|---|---|
| **Student reports** | One student's profile, diary, attendance, leave, exams, assignments, fees and transport |
| **Teacher reports** and **Staff Reports** | One person's details, attendance and leave |
| **Exam reports** | Rank-wise, subject-wise and yearly results |
| **Report Cards** | Printable report cards from [Result Assessment](./result-assessment.md) |
| **Expense**, **Income** and **Financial Summary** | See [Income & Financial Summary](./income-and-financial-summary.md) |

Most lists have a search box and an export button in the corner.

![The Financial Summary report with total income, total expense and the net result](/img/guides/admin-financial-summary.webp)

---

## Subscription & Account Management {#subscription--account-management}

Under **Subscription & Plans** you see your plan, your next bill and your payment history. You can also change plan and add addons there. See [Subscription Billing](./subscription-billing.md).

---

## System Settings {#system-settings}

| Page | What you set |
|---|---|
| **General Settings** | School details, country, time zone, logos, signature, domain, roll number order |
| **Session Year** | School years. See [Session Year Setup](./session-year-calendar-setup.md) |
| **Leave Settings** | Paid leave for staff, and weekly days off |
| **Additional User Fields** | Extra questions on the student or staff form |
| **Reminders**, **WhatsApp** and **AI Assistant** | See the pages for [reminders](./reminders-and-whatsapp.md) and the [AI Assistant](./ai-assistant.md) |
| **Notification Settings** | Only for schools with their own mobile app |
| **Online Exam Terms & Conditions** | The rules students accept before an online exam |
| **Email Template** | The emails for new staff, new parents and rejected applicants. See [Emails from 4SCH](./emails.md) |
| **Payment Settings** | Currency and payment methods |
| **Third party apis** | Google reCAPTCHA for the forms on your website |
| **Contact Us**, **About Us** and the policies | Texts shown in the apps and on your website |

**Web Settings** changes your school's public website. See [School Website & Homepage](./homepage-content-management.md).

### Backups

Go to **Database Backup** and click **Generate Backup**. The backup appears in the list when it is ready. Make one before big changes such as promoting students or deleting data.

:::danger Uploading a backup replaces your data
Restoring an old backup removes everything entered since. Contact support first if you are not sure.
:::

---

## Using the Staff App

School Admins can also use the 4SCH staff app for approvals, attendance, messages, payroll and reports on the move. Setup work, such as classes, fees and settings, is done on the website.

---

## Troubleshooting

### A Menu Item Is Missing

Your plan may not include it. Check the list of modules under **Subscription & Plans → Subscription**.

### I Can't Add More Students

You may have reached the limit of a prepaid plan. Deactivate students who left, or choose a bigger plan.

### Teachers Don't See Their Class

Check **Academic management → Academics → Class Section & Teachers**, and check that the right session year is the default.

More help: [Troubleshooting](../support/troubleshooting.md) and [Contact Support](../support/contact-support.md).
