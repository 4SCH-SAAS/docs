---
id: qr-staff-attendance
title: QR Staff Attendance
description: Let staff punch in and out by scanning a QR code at school, then review working hours, missing punches and attendance reports.
keywords: [qr attendance, staff attendance, punch in, punch out, attendance register, working hours, shift, 4SCH]
sidebar_position: 14
---

# QR Staff Attendance

Staff scan a QR code displayed at school with the staff app. The first scan punches them in and the next one punches them out. 4SCH adds up the hours and records **Present**, **Half Day** or **Absent** after school.

You can keep [marking staff attendance by hand](./staff-attendance-and-leave.md). QR attendance is an extra option and is **off** until you switch it on.

:::info Feature access
The QR menus appear under **Personnel management** if your plan includes Staff Attendance Management.
:::

---

## Before You Start

You need:

- At least one active shift, created under **Academic management → Academics → Shift**
- A shift assigned to **every active staff member** (open the staff member's record and choose the **Staff Shift**)
- The school's location
- A printed QR code, placed where staff arrive

![The Shift page with the form for a new shift and the list of shifts](/img/guides/shift.webp)

---

## Setting It Up

1. Go to **Personnel management → QR Attendance Settings**
2. Enter the **School Start Time** and **School End Time**. Scanning stops at the end time
3. Under **Attendance Location**, stand at the school and click **Use My Current Location**, or type the latitude and longitude
4. Enter the **Allowed Radius** in metres. Staff can scan only inside this circle
5. Choose the **Working Hours Calculation**:

   | Option | What counts |
   |---|---|
   | **Shift Based** | Only the time inside the staff member's assigned shift |
   | **Day Based** | Every completed session in full, even outside the shift |

6. Set the **Scan Cooldown** in seconds, so that a double scan does not punch someone out by accident
7. If you want an email about people who forgot to punch out, tick **Missing Punch Out Report** and enter the recipients
8. Click **Save Settings**
9. Under **Attendance QR Code**, choose a **QR End Date** and click **Generate QR Code**. Print it and put it up
10. Check the **Readiness** list. When every item passes, switch on **Enable QR Staff Attendance**

:::tip Choosing the radius
Phones are not always exact, especially indoors. If staff at school are told they are outside the area, increase the radius a little.
:::

![QR Attendance Settings with school times, location and the Readiness list, which shows what is still missing](/img/guides/qr-settings.webp)

---

## Punching In and Out (Staff)

1. Open the staff app
2. Go to **Academics → QR Attendance**
3. Tap **Scan QR Code** and allow the camera and location
4. Point the camera at the QR code

The screen shows whether you punched **in** or **out**, and the time. You can punch in and out several times a day, for example around lunch, and the sessions are added together.

Your location is read only at the moment you scan.

---

## Following the Day

**Personnel management → Today's Attendance** shows:

- **On Duty Now**: punched in, not yet out
- **No Punch Yet**: excludes people on leave or holiday
- **Open Sessions**: a punch in without a punch out
- **Live Floor**: one line per staff member with the shift and the time worked
- **Needs Attention**: for example staff without a shift

---

## When Attendance Becomes Final

**One hour after the School End Time**, 4SCH writes one attendance record for each staff member for that day. Approved leave and holidays are respected, so nobody on leave is marked absent.

---

## Register, Reports and Corrections

- **Attendance Register**: **Day View** lists one day, **Month Matrix** shows the whole month. An asterisk marks a day with a missing punch out
- **Attendance Reports**: Date-wise, Staff-wise, Shift-wise, Status-wise, Missing Punch Out, QR Punch History and Manual Corrections
- **Corrections**: open **Staff Attendance** to correct a record. The original punches are kept, and the change appears under **Manual Corrections**

:::note How long punches are kept
Single punch in and punch out records are deleted automatically after **1 month**. The final attendance is never deleted, so your reports remain complete.
:::

---

## Troubleshooting

### I cannot switch QR attendance on

Look at the **Readiness** list on the settings page. The most common reason is a staff member without a shift.

### The app says the QR code has expired

The **QR End Date** has passed. Generate a new code, print it and replace the old one.

### Staff cannot scan at the school

Check that location is allowed for the app and that the **Allowed Radius** is large enough.

### Someone forgot to punch out

Correct the record in **Staff Attendance**.

---

## Related Reading

- [Staff Attendance & Leave](./staff-attendance-and-leave.md)
- [Payroll Processing](./payroll.md)
