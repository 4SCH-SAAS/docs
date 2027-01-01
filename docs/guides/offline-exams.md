---
id: offline-exams
title: Offline Exams Guide
sidebar_position: 11
description: Complete guide to traditional offline examinations in 4SCH - scheduling, timetables, mark entry, and result management for all users.
keywords: [offline exams, traditional exams, exam timetable, mark entry, exam results, grading, report cards, exam scheduling]
---

# Offline Exams Guide

Offline exams are written or practical exams at school. You plan them in 4SCH, teachers enter the marks, and students and parents see the results in the app.

---

## The Steps

| Step | Who | Where |
|---|---|---|
| 1. Set the grades | School Admin | **Exam & performance → Offline Exam → Exam Grade** |
| 2. Create the exam | School Admin | **Exam & performance → Offline Exam → Manage Exam** |
| 3. Add the timetable | School Admin | The exam's action menu |
| 4. Enter marks | Teachers | **Exam & performance → Offline Exam → Upload Exam Marks** |
| 5. Check who is missing | School Admin | **Exam & performance → Offline Exam → Track Exam Marks** |
| 6. Publish | School Admin | The exam's action menu |

---

## For School Administrators

### Setting the Grades

Under **Exam Grade**, enter a **Starting Range**, an **Ending Range** and a **Grade** for each step, for example 70 to 100 is A. Cover everything from 0 to 100 without gaps. You can't publish results without grades.

![The Exam Grade page with a range of marks for each grade](/img/guides/exam-grades.webp)

### Creating an Exam

1. Go to **Exam & performance → Offline Exam → Manage Exam**
2. Enter the exam name and select one or more classes
3. If you use terms, select the **Term Exam** and the **Exam Weightage**. See [Continuous Assessment](./continuous-assessment.md)
4. Add a description if you like, and submit

### Adding the Timetable

1. Open the exam's action menu and choose **Timetable**
2. For each subject, enter the date, start time, end time, total marks and passing marks
3. Enter the last date for submitting marks
4. Submit

Students and parents see the timetable in the app.

![The exam timetable of one class with date, time and marks of each subject](/img/guides/exam-timetable.webp)

### Publishing

Choose **Publish** in the exam's action menu when all marks are in. Students and parents get a notification.

An exam can't be published while some marks are still a draft. The message names the subject, the class section and the assessment type. Ask the teacher to open those marks and click **Save & Publish**.

Teachers can't change marks of a published exam. Choose **Unpublish** if something must be corrected, and publish again afterwards.

**Clone** makes a copy of an exam that you can change for another use.

![The Exam Result page with total marks, percentage and grade of each student](/img/guides/exam-result.webp)

---

## For Teachers {#for-teachers}

You can enter exam marks **after the last exam date** in the timetable. Marks for [CA1 to CA5](./continuous-assessment.md#entering-ca-marks) can be entered earlier, during the term.

1. Go to **Exam & performance → Offline Exam → Upload Exam Marks**, or **Academics → Offline Exam → Exam Result** in the staff app
2. Choose the class section, exam and subject, and the **Assessment Type** if there is one
3. Enter the obtained marks for each student
4. Click **Save as Draft** or **Save & Publish**. In the app, tap **Save as Draft** or **Submit & Publish**

![Upload Exam Marks: three marks typed, one of them too high and shown in red, with Save as Draft and Save & Publish at the bottom](/img/guides/marks.webp)

On the website:

- The students appear as soon as everything is chosen
- **Enter** and the arrow keys go to the next student
- A mark that is higher than allowed turns red and can't be saved
- A draft may have gaps. To publish, every student needs a mark
- You can change a saved mark, but not empty it. Type 0 if the student got nothing
- The bar at the bottom shows how many students have a mark, and **Not saved yet** until you save

On a phone, the marks and the two buttons fit the screen:

<img className="phone-picture" src={require('@site/static/img/guides/marks-phone.webp').default} alt="Entering marks on a phone" width="300" />

A draft is only for you. Marks count only when they are published, and students see them only when the School Admin publishes the exam.

### Uploading Marks From a File

1. Go to **Exam & performance → Offline Exam → Bulk Upload Exam Marks**
2. Choose the class section, exam and subject
3. Click **Download Dummy File**. It already has your students in it
4. Fill in the marks, save the file as CSV and upload it
5. Uploaded marks are a **draft**. Open **Upload Exam Marks**, check them and click **Save & Publish**

![The page for uploading marks with class section, exam, subject and file](/img/guides/marks-upload.webp)

---

## For Students and Parents {#for-parents}

- **Exams** shows the date, time and total marks of each exam
- **Exam Results** shows marks, percentage and grade after publication
- Open **View CA Breakdown** to see the parts of a mark
- Download the result as a PDF

---

## Reports

**Reports → Exam reports** has three views: **rank-wise**, **subject-wise** and **yearly**. For one student, use **Student reports → Exam**.

![The exam report with marks, percentage, grade and rank of each student](/img/guides/report-exams.webp)

---

## Troubleshooting

### "Exam Not Completed Yet"

The last date in the exam timetable has not passed. If a date is wrong, correct the timetable. To enter CA marks before the exam, choose CA1 or another CA as the **Assessment Type**.

### "Some Marks Are Still a Draft"

The message lists the subjects. Their teachers must open the marks and click **Save & Publish**, or **Submit & Publish** in the app. Marks from a bulk upload are also a draft at first.

### Some Students Have No Mark Yet

You can save a draft with gaps, but you can't publish it. Fill in the missing marks, or type 0.

### "The Results of This Exam Are Published"

Marks are locked after publication. The School Admin must unpublish the exam first.

### A Subject Can't Be Removed From the Timetable

Marks are already entered for it, for example CA1. Removing the subject would delete them.

### "Exam Timetable Does Not Exists"

The subject is not in the timetable of this exam. Add it.

### "Grades Data Does Not Exists"

Set up **Exam Grade** first, and check that there are no gaps between the ranges.

### "Marks Are Not Uploaded Yet"

No published marks were found. Check **Track Exam Marks**, and ask teachers to publish their drafts.

### I Can't Edit the Exam

The exam has started. Change the timetable instead, or clone the exam.

---

## Related Reading

- [Continuous Assessment](./continuous-assessment.md)
- [Result Assessment](./result-assessment.md)
- [Offline Exams Quick Reference](./offline-exams-quick-reference.md)
