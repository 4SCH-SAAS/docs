---
id: reminders-and-whatsapp
title: Reminders & WhatsApp
description: Send automatic reminders for fees, exams and assignments, and connect your school's own WhatsApp Business number.
keywords: [reminders, fee reminder, exam reminder, assignment reminder, WhatsApp, WhatsApp Business, overdue fees, 4SCH]
sidebar_position: 23
---

# Reminders & WhatsApp

4SCH can remind parents and students about fees, exams and assignments. Reminders go to the app as notifications and, if you connect your own number, to WhatsApp.

---

## Automatic Reminders

Go to **Settings → System Settings → Reminders**. Everything is off until you switch it on. Reminders then go out from **8:00 in the morning**, in your school's time zone. A student gets at most one reminder per item per day.

| Reminder | Sent to | Days before (default) |
|---|---|---|
| Assignment not submitted yet | Students and parents | 2 |
| Online exam | Students | 1 |
| Offline exam | Students and parents | 3 |
| Fee due | Parents only | 3 |

For each reminder you can:

- Switch it on or off
- Change the number of days before, up to 30
- Choose app notifications, WhatsApp, or both. App notifications are preselected
- Edit the message. Words in double brackets, such as `{{student_name}}`, are filled in for each person. Use the placeholders listed on the page

![Reminders and Automation with a tab each for assignments, online exams, offline exams and fees](/img/guides/reminders.webp)

### Sending a Reminder Now

Use **Send Now** when you don't want to wait. The same button is available on exams. It uses your saved settings, and skips anyone who already received that reminder today.

For work or fees that are past the due date, use the **Overdue** button. Overdue notices go out only when you press it.

---

## WhatsApp

WhatsApp messages are sent from **your school's own number** through the WhatsApp Business Cloud API from Meta. It is available if your plan includes WhatsApp Messaging.

:::caution WhatsApp has a separate cost
Meta charges your school directly for WhatsApp messages. This is not part of your 4SCH subscription. Check Meta's prices before you switch it on.
:::

### Before You Start

You need a Meta business account, a phone number registered for WhatsApp Business, and message templates approved by Meta. Ask someone technical to help if you have not done this before.

### Connect Your Number

1. Go to **Settings → System Settings → WhatsApp** and open **Setup**
2. Follow the steps on the page and enter the **Phone Number ID** and access token from Meta
3. Enter the names of your approved templates
4. Click **Test Connection**
5. Switch on **Enable WhatsApp** and save

Keep the access token private. Anyone who has it can send messages in your school's name.

### What You Can Do

| Tab | Use it to |
|---|---|
| **Send Message** | Write to parents, students or staff, now or later |
| **External Users** | Keep contacts who don't have a 4SCH account |
| **Scheduled** | See and cancel messages waiting to go out. Messages can repeat weekly or monthly |
| **Templates** and **Manual Templates** | Manage the message templates approved by Meta |
| **Message Logs** | Check which messages were sent, and why one failed |

Images can be up to 5 MB and other files up to 10 MB.

---

## Troubleshooting

### Nobody Received a Reminder

Check that the reminder is switched on, and that the due date is exactly the chosen number of days away. App notifications also need the person to have signed in to the app and allowed notifications.

### WhatsApp Messages Fail

Open **Message Logs** and read the reason. The usual causes are a template that Meta has not approved, an expired token, a missing country code, or a billing problem in your Meta account.

---

## Related Reading

- [Push Notifications](./push-notifications.md)
- [School Admin Guide](./school-admin.md)
