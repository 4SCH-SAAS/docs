---
id: ai-assistant
title: AI Assistant
description: Ask questions about your school in plain language from the School Admin dashboard, using your own Google Gemini or OpenAI key.
keywords: [AI assistant, ask AI, Gemini, OpenAI, school data, dashboard, 4SCH]
sidebar_position: 24
---

# AI Assistant

The AI Assistant answers questions about your school in plain language, for example "How many students were absent today?" or "Which fees are overdue?". It can also explain how to do something in 4SCH and link to the right page.

It is for the **School Admin** and is available if your plan includes it.

---

## Setting It Up

You need your own key from **Google Gemini** or **OpenAI**. Your school pays that company directly for what it uses.

1. Go to **Settings → System Settings → AI Assistant**
2. Choose the provider and paste your key
3. Click **Test key**
4. Choose a **Model**
5. Set a **Daily question limit** to control costs
6. Click **Save**

The same page shows how much the assistant was used and an estimate of the cost.

![The AI Assistant settings with the provider, the daily question limit and the usage](/img/guides/ai-settings.webp)

---

## Asking a Question

1. Open the dashboard
2. Click **Ask AI Assistant**
3. Type your question in any language

Unless you name another session year, answers are about the **current session year**.

The assistant can only **read**. It can't change marks, fees or anything else, and it sees only your own school.

:::caution Privacy
To answer, the assistant sends the question and the school data it needs to the provider you chose. With a free Gemini key, Google may use that data to improve its products. For real student data, use a paid key and check that this fits your school's privacy policy.
:::

:::tip Check important numbers
AI can make mistakes. Before you act on an answer about money or results, confirm it in the matching report.
:::

---

## Troubleshooting

### The Ask AI Assistant Button Is Missing

Check that you are signed in as School Admin, that the key is saved, and that your plan includes the AI Assistant.

### It Stopped Answering

You may have reached the **Daily question limit**, or your account with the provider has no credit left. Use **Test key** to check.

---

## Related Reading

- [Admin Dashboard](./admin-dashboard-analytics.md)
- [School Admin Guide](./school-admin.md)
