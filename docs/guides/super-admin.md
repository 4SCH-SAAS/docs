---
id: super-admin-guide
title: Super Admin Guide
description: How the 4SCH team creates schools, manages packages and subscriptions, answers school inquiries and sets up the platform.
keywords: [Super Admin, school provisioning, custom subscription package, school inquiries, tenant switcher, platform settings, maintenance mode, two-factor authentication, email templates, 4SCH]
sidebar_position: 11
---

# Super Admin Guide

The **Super Admin** runs the 4SCH platform for all schools. If you work in one school, read the [School Admin Guide](./school-admin.md) instead.

---

## Signing In

Sign in at [ng.4sch.com/login](https://ng.4sch.com/login) with your email address and password, and leave the School Code empty.

The dashboard shows the number of schools, active and inactive schools, packages, recent transactions and the state of the server. If **View setup** is shown under the server part, open it. Something there needs attention.

---

## Creating a School {#provisioning-a-new-school}

1. Go to **Schools → Manage Schools**
2. Enter the school's name, logo, email, phone, tagline, address and country
3. Check the **School Code Prefix**. Users need the school code to sign in
4. Choose the **Default Domain** or a **Custom Domain**, and enter it without `https` and `www`
5. Submit

4SCH then prepares the school's own database. This takes a little time, and you can follow it under **Active Provisioning**. The school gets a welcome email, and an email to verify the address. You can change the school admin's name and email later from the school's action menu.

![The Manage Schools page with the Create Schools form](/img/guides/super-school-create.webp)

### If the Creation Fails

The school appears under **Failed schools**. Open its action menu to read the error, fix the cause and choose **Retry creation**.

### Working With a School

From a school's action menu you can edit it, change the school admin, reset the password, send the verification email again, or activate and deactivate the school.

:::danger Deleting a school
Moving a school to the trash can be undone. Deleting it from the trash removes its database and files for good.
:::

---

## School Inquiries {#reviewing-school-inquiries}

Schools that apply through the website appear under **Schools → School Inquiries**. Read the details, contact the school, then set it to **Approved** or **Rejected**. If the page says that inquiries are disabled, follow the link there to switch them on. You can ask for more information in the form under **School Additional Fields**.

---

## Demo Schools

Use a demo school to show 4SCH to customers. 4SCH fills it with invented data for a Nigerian school: Nursery 1 to SS 3, three terms from September to July, exams with CA1, CA2 and grades A1 to F9, fees in naira, payroll and bus routes.

### Creating a Demo School

1. Go to **Schools → Demo schools** and click **Create Demo School**
2. Enter the name, the plan, the size and the admin's email address and password
3. Submit, and wait until the school is ready. This takes a few minutes

| Size | Students |
|---|---|
| **Small** | About 100 |
| **Medium** | About 300 |
| **Large** | About 600 |
| **No demo data** | None. You get an empty school |

Every teacher, parent and student in the demo school gets the password you enter here, so choose one you don't use anywhere else. A demo school gets no welcome email.

### Choosing the Public Demo

Only one demo school is offered to visitors of the 4SCH website. The others are on **Standby**. On the **Demo schools** page you can switch the public one, and use **Change domain** to give a school another address.

:::caution Before you make a demo school public
The sign-in page of a demo school shows the admin's email address to every visitor. Give the admin a strong password of its own, and give visitors a sign-in only when you want them to have one.
:::

## Packages, Addons and Subscriptions {#managing-subscription-packages}

| Page | What it does |
|---|---|
| **Packages & Subscription → Package** | Creates the plans. **Prepaid** has a fixed price and limits. **Postpaid** is charged per active student and staff member |
| **Packages & Subscription → Addons** | Sells one feature on its own. An addon ends together with the plan |
| **Features**, at `/features` (not in the menu) | Shows the permissions that belong to each feature |
| **Packages & Subscription → Subscription** | Shows the plan of each school, and lets you change the current cycle |
| **Packages & Subscription → Subscription Transaction** | Shows all payments |
| **Packages & Subscription → Manual Payments & Cheques** | Lets you check payments made by bank transfer or cheque |

Only **published** packages are shown to schools. Drag the rows and click **Update Rank** to change their order.

![The list of packages with type, days and how many schools use each one](/img/guides/super-packages.webp)

### Checking Manual Payments

When a school pays by bank transfer, its plan or addon starts right away. Compare the receipt with your bank statement, then approve it or reject it with a reason.

- A school whose **plan or bill** payment was rejected must pay again. It is locked after the grace days if it does not
- A rejected **addon** stops at once
- Record a cheque yourself, and mark it as cleared or bounced later

### Trial, Grace Days and Tax

- **Subscription Settings**: free trial days and limits, the days a school has to pay a bill, and how many days before the end a warning is shown
- **Tax Settings**: a default tax and different taxes for each country. A change applies from a school's next billing cycle

---

## Website and Blog

- **Web Settings**: the texts, colours, pictures, feature sections, videos and questions on the public 4SCH website
- **Blog Management**: posts, categories and tags, with a checklist for search engines
- **Feature Videos**: short videos about features. YouTube or Vimeo links work best

---

## System Settings {#global-system-settings}

| Page | What you set |
|---|---|
| **General Settings** | Name, logos, security and server options |
| **App Settings** | Links and versions of the apps, forced updates and maintenance for the apps and the student website |
| **Email Configuration** | The mail account. Send a test with **Verify** before you create schools |
| **Email Template** | The texts of emails to schools |
| **Payment Settings** | How schools pay you, including manual payment |
| **Notification Settings** | The Firebase project of the 4SCH apps |
| **Language** | Languages and texts of the admin panel, the apps and the student website |
| **External Storage** | Keeps files in Amazon S3 or Cloudflare R2 |
| **Health** | Checks the database, background jobs and live chat |
| **Third party apis** | Google keys for maps and reCAPTCHA |
| **Guidance** | The help links shown to schools |
| **AI Support** | Opens the admin area of the support assistant |

:::danger System Update and Deployment mode
Leave **System Update** and **Deployment mode** to the technical team. A wrong update can overwrite 4SCH's own changes or stop the platform for all schools.
:::

---

## Your Own Staff

You can add staff for the 4SCH team, give them roles and assign schools to them. The platform has its own expenses and payroll too. They work as they do in a school.

---

## Regular Checks

**Every day**: failed schools, inquiries, manual payments under review.

**Every week**: schools whose plan ends soon, unpaid bills, the **Health** page.

---

## Troubleshooting

### Schools Get No Emails

Open **Email Configuration** and send a test. For Gmail, use an app password.

### A New School Stays in Provisioning

Open **Health** and test the queue worker. If it does not run, no school can be created and no email is sent.

### Live Chat Does Not Work

Open **Health** and test the live chat service.

---

## Related Reading

- [Subscription Billing](./subscription-billing.md)
- [When a Subscription Ends](./subscription-expiry-retention-policy.md)
