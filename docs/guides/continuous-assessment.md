---
sidebar_position: 12
title: Continuous Assessment (CA) System
description: Complete guide to the Continuous Assessment system in 4SCH - configure weighted scoring, manage CA types, and track student progress across terms and sessions.
keywords: [continuous assessment, CA system, weighted scoring, term total, session cumulative, exam weightage, CA1, CA2, assessment management, progressive evaluation]
help_keys:
  term_exams:
    intro: "Term Exams organize your assessments and CA calculations. Create one Term Exam for each Academic Period in your school year."
    name: "Give it a clear name like 'Term 1 Exam' or 'First Term Exam'. For best results, use the same name as your matching Academic Period."
    session_year: "Select the current academic session this Term Exam belongs to."
    start_date: "When this assessment period begins. This should align with your Academic Period."
    end_date: "When this assessment period ends. Must be after the start date."
    school: "The school this Term Exam belongs to. Auto-filled to your school."
    linked_exams: "Number of exams currently linked to this Term Exam. Term Exams with linked exams cannot be deleted."
  ca_config:
    intro: "Configure how Continuous Assessment marks are weighted for this exam. Total weightage must equal exactly 100%."
    ca_type: "Type of continuous assessment (CA1, CA2, CA3, etc.). Each represents a separate assessment opportunity."
    weightage: "Percentage weight (0-100) this assessment contributes to the term total. All weightages must sum to 100%."
    exam_weightage: "Percentage weight of the final exam component. Together with CA weightages, must total exactly 100%."
    total_validation: "The system requires all weightages (CA1 + CA2 + ... + Exam) to add up to exactly 100%. Adjust values until total shows 100%."
  ca_marks:
    intro: "Enter marks for each assessment type (CA1, CA2, Exam) separately. Each type contributes its weighted score to the term total."
    ca_type_select: "Select which assessment type you're entering marks for. Submit each type separately."
    obtained_marks: "Marks the student actually scored. Must be less than or equal to total marks."
    total_marks: "Maximum possible marks for this assessment."
    draft: "Save as Draft to continue editing later. Marks won't be visible to students until published."
    publish: "Publish makes the marks visible to students and parents immediately."
---

# Continuous Assessment (CA) System

With Continuous Assessment, a term mark is made of several parts, for example **CA1 20%**, **CA2 20%** and **Exam 60%**. 4SCH adds them up for you.

CA is optional. Exams without CA work as normal [offline exams](./offline-exams.md).

---

## How It Fits Together

| Part | What it is | Example |
|---|---|---|
| **Term Exam** | The assessment period | First Term |
| **Exam** | The exam for one or more classes in that period | First Term Exam, JSS 1 |
| **CA types** | The parts of the mark, up to five plus the exam | CA1, CA2, Exam |
| **Term Total** | The parts added together | 16 + 15 + 45 = 76 of 100 |

---

## Setting It Up {#getting-started}

### Step 1: Create the Term Exam

1. Go to **Exam & performance → Offline Exam → Manage Term Exams**
2. Click **Create Term Exam**
3. Enter the name, session year, start date and end date
4. Submit

A term exam with linked exams can't be deleted.

![The list of term exams with start and end date and the number of exams](/img/guides/term-exams.webp)

### Step 2: Create the Exam

1. Go to **Exam & performance → Offline Exam → Manage Exam**
2. Enter the name and select the classes
3. Select the **Term Exam**
4. Enter the **Exam Weightage**, for example 60
5. Submit, then add the exam timetable

### Step 3: Configure the CA Types {#configuring-ca-for-exams}

1. In the exam's action menu, choose **Configure CAs**
2. Add each CA type and its weightage, for example CA1 with 20 and CA2 with 20
3. Check that the total is **exactly 100%**
4. Save

:::caution Decide before marks are entered
Changing the weightage later changes the totals of all students. Agree on it at the beginning of the term.
:::

---

## Entering CA Marks {#entering-ca-marks}

Teachers can enter CA1 to CA5 **at any time during the term**, also before the exam. The mark for the exam itself opens **after the last exam date** in the timetable.

Before teachers start, the School Admin must have:

- Created the exam and configured its CAs
- Added the subject to the exam timetable. The date can still change later

1. Go to **Exam & performance → Offline Exam → Upload Exam Marks**
2. Choose the class section, exam and subject
3. Choose the **Assessment Type**, for example CA1. The students appear by themselves
4. Type the marks
5. Click **Save as Draft** or **Save & Publish**
6. Do the same for CA2 when you have those marks, and for **Exam** after the exam

The highest mark for each part follows its weightage. If CA1 counts 20%, it has 20 marks.

:::note CA marks alone are not a result
Students and parents see nothing until the exam is published. The exam can be published only when the **Exam** marks are in. Until then, **Track Exam Marks** shows the subject as pending.
:::

![Upload Exam Marks: three marks typed, one of them too high and shown in red, with Save as Draft and Save & Publish at the bottom](/img/guides/marks.webp)

In the staff app, see [CA on Mobile Apps](./continuous-assessment-mobile.md).

---

## Publishing Results

1. Check **Track Exam Marks** for missing marks
2. In **Manage Exam**, choose **Publish** in the exam's action menu

Students and parents get a notification.

---

## Reading the Result {#understanding-session-cumulative}

| Word | Meaning |
|---|---|
| **View CA Breakdown** | Shows the marks of each part |
| **Term Total** | The parts added together for one term exam |
| **Session Cumulative** | The average of the term totals so far in the session year. You find it on the result PDF |

---

## CA in Reports {#ca-in-reports}

In **Reports → Student reports → Exam**, an exam with CA has one row per subject with the total of all parts.

![The Exam tab of a student report with the marks and grade of the term exam and the online exams](/img/guides/student-report-exam.webp)

---

## Older Exams Without CA {#migrating-legacy-exams-to-ca-structure}

Old exams keep working. You don't need to change them. If you want CA for an exam that already has marks, use **Configure CAs** on it, then check a few students' marks before you publish. For many exams at once, [contact support](../support/contact-support.md).

---

## Common Questions {#common-questions}

### What Is the Difference Between a Semester and a Term Exam

A **semester** organises teaching: subjects, lessons and timetables. A **term exam** organises assessment. Most schools have one term exam for each semester and give both the same name.

### Can I Use CA for Some Classes Only

Yes. CA is set for each exam. Other exams are not affected.

### Can I Have Different Weightages Each Term

Yes. For a fair comparison, most schools keep them the same all year.

### How Is This Different From Result Assessment

CA splits the mark of **one exam**. [Result Assessment](./result-assessment.md) combines exams, assignments, online exams and attendance into a final result with a report card.

---

## Troubleshooting

### I Can't Save the Weightage

The total is not exactly 100%. Add up all CA types and the exam weightage.

### There Is No Assessment Type to Choose

CA is not configured for this exam. The School Admin does this in **Manage Exam**.

### A Student's Total Is Too Low

One part is missing or still a draft. Check each assessment type for that student.

---

## Related Reading

- [CA Quick Reference](./continuous-assessment-quick-reference.md)
- [Offline Exams](./offline-exams.md)
