---
id: overview
title: School Management System Guides
slug: /
sidebar_position: 1
description: Complete documentation for 4SCH School Management System. Guides for teachers, students, parents, administrators, and staff in Nigerian schools.
keywords: [4SCH documentation, school management system Nigeria, teacher guide, student portal, parent portal, school admin, Nigerian schools, educational software, school ERP, attendance system]
sidebar_label: Overview
---

import Link from '@docusaurus/Link';
import CardGrid from '@site/src/components/CardGrid';

import DashboardIcon from '@site/src/components/icons/Dashboard';
import AcademicIcon from '@site/src/components/icons/Academic';
import AttendanceIcon from '@site/src/components/icons/Attendance';
import GradesIcon from '@site/src/components/icons/Grades';
import UsersIcon from '@site/src/components/icons/Users';
import FinanceIcon from '@site/src/components/icons/Finance';
import MessagingIcon from '@site/src/components/icons/Messaging';
import ReportsIcon from '@site/src/components/icons/Reports';
import SecurityIcon from '@site/src/components/icons/Security';
import StaffIcon from '@site/src/components/icons/Staff';

# 4SCH Documentation

Use these docs to set up 4SCH and run day-to-day school operations. Start with the guide that matches your role.

<Video id="start-01" />

**Search tip:** use short keywords such as `attendance`, `fees`, `timetable`, or `leave`.

<div style={{display: 'flex', gap: '0.75rem', flexWrap: 'wrap', margin: '1rem 0 1.25rem'}}>
  <Link className="button button--primary" to="/intro/quick-start">Quick Start</Link>
  <Link className="button button--secondary" to="/intro/learn-by-video">Learn by Video</Link>
  <Link className="button button--secondary" to="/support/troubleshooting">Troubleshooting</Link>
  <Link className="button button--secondary" to="/support/contact-support">Contact Support</Link>
</div>

## Choose Your Role

### School Leadership & Administration

<CardGrid
  cards={[
    {
      to: '/guides/school-admin',
      title: 'School Administrator',
      description: 'Complete system setup, management, and oversight',
      icon: <DashboardIcon />,
    },
  ]}
/>

![The dashboard of a school admin](/img/guides/admin-dashboard.webp)

### Teaching & Academic Staff

<CardGrid
  cards={[
    {
      to: '/guides/teacher-guide',
      title: 'Teacher',
      description: 'Attendance, assignments, grades, and messaging',
      icon: <GradesIcon />,
    },
  ]}
/>

<img className="phone-picture" src={require('@site/static/img/guides/staff-menu.webp').default} alt="The Academics menu of a teacher in the staff app" width="300" />

### Parents & Students

<CardGrid
  cards={[
    {
      to: '/guides/parent-guide',
      title: 'Parent/Guardian',
      description: 'Follow your child, pay fees, ask for leave',
      icon: <UsersIcon />,
    },
    {
      to: '/guides/student-guide',
      title: 'Student',
      description: 'Lessons, homework, exams and results on the web and in the app',
      icon: <AcademicIcon />,
    },
  ]}
/>

![The home page of the student website](/img/guides/student-home.webp)

### Support & Finance Staff

<CardGrid
  cards={[
    {
      to: '/guides/accountant-guide',
      title: 'Accountant/Bursar',
      description: 'Fees, expenses, income, payroll and reports',
      icon: <FinanceIcon />,
    },
    {
      to: '/guides/non-teaching-staff-guide',
      title: 'Non-Teaching Staff',
      description: 'Admissions, office work, leave and tasks',
      icon: <StaffIcon />,
    },
    {
      to: '/guides/driver-guide',
      title: 'Driver',
      description: 'Bus trips, passengers and reporting problems',
      icon: <StaffIcon />,
    },
  ]}
/>

## Common Tasks

<CardGrid
  cards={[
    {
      to: '/intro/quick-start',
      title: 'Set up a new school',
      description: 'Session year, classes, subjects, people',
      icon: <AcademicIcon />,
    },
    {
      to: '/reference/data-import-export',
      title: 'Import or export data',
      description: 'Students, staff, and templates',
      icon: <UsersIcon />,
    },
    {
      to: '/guides/school-admin#fee-management',
      title: 'Create fees',
      description: 'Fee types, due dates, installments and payments',
      icon: <FinanceIcon />,
    },
    {
      to: '/guides/teacher-guide#marking-attendance',
      title: 'Mark attendance',
      description: 'Daily presence and absence tracking',
      icon: <AttendanceIcon />,
    },
    {
      to: '/guides/teacher-guide#entering-grades',
      title: 'Enter grades and exam scores',
      description: 'Assessments, marks, and results',
      icon: <GradesIcon />,
    },
  ]}
/>

## What's New

See [What's New in v1.14.0](../reference/v1.14.0-end-user-changes.md).

## Need Help?

- If something is not working, start with the **[Troubleshooting](/support/troubleshooting)** guide.
- For account or access issues, see **[Understanding User Roles](/intro/user-roles)**.
- To contact the team, use **[Contact & Support](/support/contact-support)**.

## About 4SCH

**4SCH** is a complete school management system that helps schools stay organised and connected.

It supports:
- **Student & staff records**
- **Attendance tracking**
- **Results & report cards**
- **Timetables**
- **Fee management & online payments**
- **Messaging & announcements**
- **Reports & insights**
- **Online and Offline Exams**
- **Staff leave and payroll**
- **Transportation**
- **School website**

## Get Started Today

Ready to streamline your school operations? Explore our **[Quick Start Guide](/intro/quick-start)** to get up and running.
