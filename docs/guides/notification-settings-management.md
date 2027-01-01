---
id: notification-settings-management
title: Notifications for Admins
sidebar_label: Notifications for Admins
description: How School Admins send notifications in 4SCH and what is sent automatically.
keywords: [notifications, push notifications, email notifications, in-app notifications, notification settings, notification preferences, FCM, Firebase, bulk notifications, alerts]
---

# Notifications for Admins

This page explains how a school sends messages, and what each setting does. For help on a phone, see [Push Notifications](./push-notifications.md).

---

## Messages 4SCH Sends by Itself

People get a notification in the app when something concerns them, for example a new assignment, a published result, a leave decision or a fee payment. You don't need to set this up.

---

## Sending a Message Yourself {#sending-notifications}

1. Go to **Communication & media → Notification**
2. Choose **Roles**, single users, or **Over Due Fees**
3. Enter the title and message, and add an image if you like
4. Click **Submit**

Keep the title short. Only the first words show on a locked phone. Messages can't be taken back after they are sent.

In the staff app, use **Academics → Message → Manage Notification**.

![The Notification page with a title and message on the left and the people to choose on the right](/img/guides/notification.webp)

---

## Reminders and WhatsApp

Automatic reminders for fees, exams and assignments are under **Settings → System Settings → Reminders**. See [Reminders & WhatsApp](./reminders-and-whatsapp.md).

---

## Emails {#email-notifications}

4SCH sends emails for new accounts, password resets and rejected applications. You can change the wording under **Settings → System Settings → Email Template**. Click the buttons under the text to add details such as the name or password.

Email is sent by 4SCH. Schools don't need to set up a mail server.

See [Emails from 4SCH](./emails.md) for a picture of every email and who gets it.

![The Email Template page with one tab for each email and the text to change](/img/guides/email-template.webp)

---

## The Notification Settings Page {#push-notifications}

**Settings → System Settings → Notification Settings** is only for schools that have **their own mobile app**. It asks for the Firebase project and service file of that app.

If your school uses the normal 4SCH apps, leave this page empty. Notifications work without it.

---

## Troubleshooting {#troubleshooting}

### Nobody Got My Message

Check that the message is in the list on the **Notification** page and that you chose the right roles. People must have signed in to the app and allowed notifications.

### One Person Did Not Get It

Follow the steps in [Push Notifications](./push-notifications.md#troubleshooting).

### Emails Don't Arrive

Check the spelling of the address and the spam folder. If no emails arrive for anyone, [contact support](../support/contact-support.md).

---

## Related Reading

- [Student Diary, Announcements & Notifications](./diary-and-announcements.md)
- [Reminders & WhatsApp](./reminders-and-whatsapp.md)
