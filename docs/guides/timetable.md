---
id: timetable
title: Timetable Setup & Auto Generate
description: Set the school day, breaks and bell schedule, then build class timetables by hand or let 4SCH generate them from your rules.
keywords: [timetable, auto generate, bell schedule, breaks, subject rules, teacher availability, periods, shift, 4SCH]
sidebar_position: 10
---

# Timetable Setup & Auto Generate

You describe the school day once: hours, period length, working days and breaks. Then you build each class timetable **by hand**, or let 4SCH **generate** a draft that you can adjust.

Everything is under **Schedule & attendance → Timetable**.

:::info Feature access
**Class Timetable** and **Timetable setup** need Timetable Management. **Auto generate**, **Subject rules** and **Teacher availability** need the Auto Timetable Generator. You see each one only if your plan includes it.
:::

---

## Step 1: Set Up the School Day

1. Go to **Schedule & attendance → Timetable → Timetable setup**
2. Enter the **Start Time** and **End Time**
3. Enter the **Period length** (10 to 180 minutes)
4. Select the **Working days**
5. Click **Save changes**
6. Click **Add break** for each break, for example assembly or lunch, and enter its name and times
7. Check the **Bell schedule**, which shows every period and break of the day

![Timetable Setup with school hours, period length, working days and the bell schedule](/img/guides/timetable-setup.webp)

### Schools with Shifts

Each shift has its own tab. Its hours come from the **Shift** page, and it can have its own breaks. The period length and working days are the same for all shifts.

---

## Step 2: Build a Timetable by Hand

1. Go to **Schedule & attendance → Timetable → Class Timetable**
2. Click the edit button of a class section
3. Place the subjects in the periods

Teachers must already be assigned to the subjects under **Academic management → Academics → Class Section & Teachers**.

If that is all you need, you can stop here.

![The timetable editor with the subjects on the left and the week on the right](/img/guides/timetable-edit.webp)

---

## Step 3: Generate a Timetable Automatically

### Enter the Subject Rules

Go to **Schedule & attendance → Timetable → Subject rules** and choose a class. For each subject, enter:

| Setting | Meaning |
|---|---|
| **Periods / week** | How often the subject is taught. 0 leaves it out |
| **Max / day** | 1 means never twice on the same day |
| **Back-to-back** | Whether two periods in a row are avoided or allowed |
| **Preferred time** | For example, mornings for Mathematics |

Also set the **Free periods per week**. Lessons and free periods together must fill the week exactly. The page shows how many are missing or too many, and can suggest the right number.

Click **Save rules**. Use **Copy rules to...** for classes with the same plan.

![The Subject Rules page with the weekly periods of one class](/img/guides/timetable-rules.webp)

### Enter Teacher Availability

Go to **Schedule & attendance → Timetable → Teacher availability** and choose a teacher. Click a period to switch between:

- **Available**
- **Unavailable**: the generator never uses it
- **Prefer not**: used only if needed

You can also set **Max periods per day**. You only need to do this for teachers with restrictions.

![The Teacher Availability page with the week of one teacher](/img/guides/timetable-availability.webp)

### Generate

1. Go to **Schedule & attendance → Timetable → Auto generate**
2. **What to generate**: choose all class sections or only some, then a **Mode**:
   - **Full** builds new timetables
   - **Fill empty periods** keeps the current lessons and fills the gaps
3. Choose the **Effort**: **Quick**, **Normal** or **Thorough**
4. **Readiness checks**: fix every error in the list. Warnings do not stop you
5. Click **Generate timetable**

![The Auto Generate page with the choices, the readiness checks and the summary](/img/guides/timetable-generate.webp)

### Review and Apply the Draft

The result is a **draft**. Teachers, students and parents see nothing new until you apply it.

- **Needs attention** lists lessons that could not be placed, with the reason and suggested fixes
- Click **Edit draft** to drag a lesson to another period, or select it and choose **Move to...**
- **Lock** a lesson to keep it in place, then **Regenerate** to try again around it
- **Validate** checks the draft against the current rules
- Click **Apply timetable** to make it live, or **Discard** to drop it

:::caution Applying a full draft
Applying a **Full** draft replaces the current timetables of the sections in it. The replaced timetables are kept with the run, under **History**.
:::

---

## What the Generator Always Respects

- No teacher is in two places at once, across all sections and shifts
- No lesson is placed in a break or in a period when a teacher is unavailable
- The weekly periods and daily limits you set
- Parallel electives are taught in the same period
- Locked lessons stay where they are

---

## Troubleshooting

### Auto generate shows errors

The most common reasons are a subject without a teacher, weekly periods that do not fill the week, and a teacher with more periods than available time.

### Some lessons were not placed

Open **Needs attention**. Place them by hand, relax a rule, or give some lessons to another teacher.

### A draft is marked Stale

The rules, subjects or teachers changed after it was generated. Click **Validate** or **Regenerate**.

---

## Related Reading

- [Online Classes](./online-classes.md)
- [Teacher & Subject Assignment](./teacher-subject-assignment.md)
- [Holidays](./holidays.md)
