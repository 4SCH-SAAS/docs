---
id: student-entry-exit
title: Student Entry & Exit
description: Scan student ID cards at the gate, notify parents when their child arrives or leaves, and give teachers a pre-filled attendance list.
keywords: [student entry, student exit, gate scanner, gate log, id card qr, late entry, parent notification, 4SCH]
sidebar_position: 15
---

# Student Entry & Exit

Staff scan the QR code on a student's ID card at the gate. Parents can be notified, and the class teacher's attendance list is filled in for them to check.

:::note Gate scans are not attendance
A scan only shows that the student passed the gate. **The class teacher's attendance is the final record**, and a scan never changes it.
:::

You find it under **Schedule & attendance → Student Entry & Exit** if your plan includes Attendance Management.

---

## Setting It Up

### 1. Print the QR Code on ID Cards

1. Go to **Certificate & ID Card → ID Card Settings**
2. Choose **Student** as the target audience
3. Under **Entry & Exit QR code**, choose **Back side** or **Front side**
4. Choose the position and the **QR size**. Larger codes scan faster at the gate
5. Check the preview, click **Save**, then print the cards from **Student ID Card**

Cards that already have the code keep working if you change these settings later.

![The ID Card Settings with the position of the QR code and a preview of the card](/img/guides/id-card-settings.webp)

### 2. Switch It On

1. Go to **Schedule & attendance → Student Entry & Exit → Settings**
2. Switch on **Enable Student Entry & Exit**
3. Enter the **Grace minutes**. A student scanned later than the start time plus these minutes is tagged **Late entry**
4. Switch on **Record exit** if you also want to scan students when they leave
5. Choose **Notify parent on entry** and **Notify parent on exit**
6. Click **Submit**

The start time comes from **Timetable setup**, or from the class's shift.

:::caution WhatsApp costs
Parents are notified in the app. If your school also uses [WhatsApp](./reminders-and-whatsapp.md), the message goes there too, and WhatsApp messages have a cost.
:::

![The Student Entry and Exit Settings with the grace minutes, exit scans and messages to parents](/img/guides/gate-settings.webp)

---

## Scanning at the Gate

1. Open the staff app
2. Go to **Academics → Student Entry & Exit → Gate Scanner**
3. Choose **Entry** or **Exit**
4. Choose **Single scan**, or **Continuous scan** when many students arrive together
5. Point the camera at the QR code on the card

If a student forgot the card, use **Mark entry** to record them by hand. Teachers and helpers can scan by default. For other staff, the School Admin adds the permission to their role under **Role & Permission**.

---

## Taking Attendance After the Scans

When the class teacher opens attendance, the list is **pre-filled from the gate scans** of that date. The teacher checks the list, changes anyone if needed and submits. 4SCH asks for confirmation when students would be marked absent because they have no gate entry.

---

## Gate Log and Reports

- **Gate Log**: today's scans with **Entered**, **Late** and **Not scanned**
- **Reports → Mismatch**: students who were scanned at the gate but marked absent by the teacher. Look at this list daily, because it can show that a student entered the school but did not reach the class
- **Reports → Late entry**: how often each student came late

Gate scans are deleted automatically after **1 month**. The teacher's attendance is never deleted.

![The Gate Log of one class with entry time, exit time and status](/img/guides/gate-log.webp)

---

## What Parents See

Parents receive a notification if you switched it on. In the app, **Gate History** on the child's page shows entry and exit times, week by week.

---

## Related Reading

- [Student Leave](./student-leave.md)
- [Attendance Reports](./attendance-reports.md)
- [Automatic Timetable](./timetable.md)
