---
id: data-import-export
title: Data Import & Export Guide
sidebar_label: Data Import & Export
sidebar_position: 2
description: Add students, teachers, staff, marks and questions from a CSV file, and export lists from 4SCH.
keywords: [data import, CSV upload, bulk student import, export data, data migration, staff import, student enrollment, CSV templates, data transfer, Excel import]
---

# Data Import & Export

Add many students, teachers, staff, marks or questions from a file, and export lists to a spreadsheet.

---

## How Every Import Works

<Video id="print-06" />

1. Open the import page
2. Click **Download Dummy File**. This is the template
3. Open it in Excel or Google Sheets. Delete the example row and enter your data
4. Save it as **CSV**. Other formats are refused
5. Upload the CSV file and submit
6. For students, teachers and staff: open their list, click **Inactive**, tick the people, click **Active** and confirm

:::note People from a file start as inactive
They can sign in only after you activate them. Active people count in your subscription.
:::

:::caution Rules for the file
Don't rename, move or delete columns. Write dates as day-month-year, for example 15-08-2014. Try with two or three rows first.
:::

---

## Students {#student-import}

**Page**: **Academic management → Students → Add Bulk Data**. Choose the session year and class section first. One file is for one class section.

| Column | Example |
|---|---|
| `first_name`, `last_name` | Ada, Obi |
| `country_code`, `mobile` | 234, 8012345678 |
| `gender` | male or female |
| `dob` | 15-08-2014 |
| `admission_date` | 01-09-2026 |
| `current_address`, `permanent_address` | 12 School Road, Lagos |
| `guardian_email` | `parent@example.com` |
| `guardian_first_name`, `guardian_last_name` | Ngozi, Obi |
| `guardian_gender` | male or female |
| `guardian_country_code`, `guardian_mobile` | 234, 8012345678 |

Use the **same guardian email** for brothers and sisters, so that the parent has one account. Tick **Send email** to send the sign-in details.

![The Add Bulk Data page with session year, class section, file upload and the Download Dummy File button](/img/guides/bulk-import.webp)

---

## Teachers {#teacher-import}

**Page**: **Academic management → Teacher → Bulk Upload**

Columns: `first_name`, `last_name`, `country_code`, `mobile`, `email`, `gender`, `dob`, `qualification`, `current address`, `permanent address`, `salary`, `joining_date` and the staff shift. Every email address must be different.

![The Teacher Bulk Upload page with the file field and the Download Dummy File button](/img/guides/teachers-upload.webp)

---

## Staff {#staff-import}

**Page**: **Personnel management → Staff Management → Bulk Upload**. Choose the role first.

Columns: `first_name`, `last_name`, `country_code`, `mobile`, `email`, `dob`, `salary`, `joining_date` and `shift`.

![The Staff Bulk Upload page with the role, the file field and the Download Dummy File button](/img/guides/staff-upload.webp)

---

## Exam Marks {#marks-import}

**Page**: **Exam & performance → Offline Exam → Bulk Upload Exam Marks**

Choose the class section, exam and subject, then download the file. It already has the students and total marks. Fill in only `obtained_marks`. The last exam date must have passed.

Uploaded marks are a draft. Open **Upload Exam Marks** and click **Save & Publish**.

---

## Online Exam Questions

**Page**: **Exam & performance → Online Exam → Add Bulk Questions**. Choose the class and subject. To add more than four options, add the columns `option e`, `option f` and so on after `option d`.

![The Add Bulk Questions page with class, subject and file](/img/guides/questions-upload.webp)

---

## Additional Fields

If you created **Additional User Fields**, the template has a column for each of them. The second sheet of the template shows the values you can use.

---

## Exporting

Most lists have an **export button** above the table. Choose a format, such as CSV or Excel. Set the filters first, because only matching rows are exported.

Results, receipts, payslips and certificates are downloaded as PDF from their own pages. For a copy of all data of your school, use **Database Backup**.

:::caution Protect exported files
They contain personal data. Don't send them by open email or leave them on shared computers. Delete them when you are done.
:::

---

## Troubleshooting

### The File Is Not Accepted

Save it as **CSV**. In Excel, choose **File → Save As → CSV UTF-8**.

### "The Email Has Already Been Taken"

A person with this email exists already. Look for them in the list, also under inactive and trashed.

### Phone Numbers Look Wrong

Excel removes a zero at the beginning and shortens long numbers. Set the column to **Text** before you type.

### Dates Are Refused

Use day-month-year and check that Excel did not change the format when it saved the file.

### I Reached the Limit

Your trial or prepaid plan has a maximum number of students or staff. See [Subscription Billing](../guides/subscription-billing.md).

---

## Related Reading

- [School Admin Guide](../guides/school-admin.md#user-management)
- [Offline Exams](../guides/offline-exams.md)
