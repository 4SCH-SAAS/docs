---
id: session-year-calendar-setup
title: Session Year & Academic Calendar Setup
sidebar_label: Session Year Setup
description: Create session years and semesters in 4SCH and move to a new year.
keywords: [session year, academic calendar, academic year, semester setup, term setup, school calendar, academic planning, session management, year transition, student promotion]
---

# Session Year Setup

A **session year** is your school year, for example 2026/2027. Attendance, fees, exams and results belong to a session year.

---

## Creating a Session Year {#creating-session-year}

<Video id="setup-04" />

1. Go to **Settings → System Settings → Session Year**
2. Enter the name, start date and end date
3. To copy your setup from an earlier year, select it under **Migrate Data From**
4. Tick what you want to copy, check the review step and submit

![The Session Years page with the form for a new year and the list of years](/img/guides/admin-session-year.webp)

### What You Can Copy {#copying-configuration}

- Semesters, with the dates moved to the new year
- Class subjects and subject teachers
- Timetables
- Fee policy
- Leave settings and staff payroll settings
- Co-scholastic achievements

Students are not copied. Move them with **Academic management → Students → Promote students**.

---

## Starting the New Year

1. Create the new session year
2. Promote the students. See [Promoting Students](./school-admin.md#promoting-students-at-the-end-of-the-year)
3. Set the new session year as the **default**
4. Check class teachers, subject teachers and fees

:::caution Changing the default session year deletes the chat history
4SCH shows this warning on the page. Tell teachers and parents to save anything they still need.
:::

---

## Semesters {#configuring-semesters}

Use semesters if classes have different subjects or timetables in each part of the year. Many schools name them First Term, Second Term and Third Term.

1. Go to **Academic management → Academics → Semester**
2. Enter a name, start date and end date. The dates of two semesters must not overlap
3. When you create a class, tick **Include Semesters**

Semesters organise teaching. For terms in results, use **Manage Term Exams**. See [Continuous Assessment](./continuous-assessment.md#common-questions).

![The Semester page with name, start date and end date](/img/guides/semester.webp)

---

## Looking at an Earlier Year

Choose another session year at the top of the page to see its records. This changes only what you see. It does not change the default for the school.

---

## Deleting

- The default session year can't be deleted
- **Manage Data** on the session year page deletes chosen data of a year. This can't be undone, so [make a backup](./school-admin.md#backups) first

---

## Troubleshooting

### Old Classes or Fees Still Show

Check the session year at the top of the page, and which one is the default.

### A Subject Is Missing in the New Year

Subjects of a class are kept per year. Copy them when you create the year, or add them under **Academic management → Academics → Class Subject**. Each subject needs a [syllabus](./teacher-subject-assignment.md#create-the-syllabus) first.

---

## Related Reading

- [School Admin Guide](./school-admin.md)
- [Holidays](./holidays.md)
