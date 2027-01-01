---
id: integrations
title: Integrations
sidebar_position: 3
description: Connect 4SCH with payment providers, WhatsApp, an AI provider and Google reCAPTCHA.
keywords: [payment gateway, Paystack, Flutterwave, Stripe, Razorpay, WhatsApp, reCAPTCHA, 4SCH]
---

# Integrations

You can connect 4SCH with these services. Your school needs its own account with each of them. Most of them charge fees of their own.

| Service | Used for | Where to set it up |
|---|---|---|
| Paystack, Flutterwave, Stripe, Razorpay | Online school fees | **Settings → System Settings → Payment Settings** |
| WhatsApp Business | Messages and reminders | [Reminders & WhatsApp](../guides/reminders-and-whatsapp.md) |
| Google Gemini or OpenAI | Questions about your school | [AI Assistant](../guides/ai-assistant.md) |
| Google reCAPTCHA | Protects the forms on your website | **Settings → System Settings → Third party apis** |
| Firebase | Only for schools with their own app | **Settings → System Settings → Notification Settings** |

Email is sent by 4SCH, so schools don't need to connect a mail service.

---

## Payment Gateways {#payment-gateways}

The steps are the same for every provider.

1. Open a business account with the provider and complete its checks
2. In the provider's dashboard, find the **API keys**
3. In 4SCH, go to **Settings → System Settings → Payment Settings** and choose the provider
4. Set the status to **Enable** and paste the keys
5. Copy the **Webhook URL** shown there and enter it in the provider's dashboard. Without it, payments can stay pending
6. Choose your **Currency** and submit
7. Test with a small payment, and check it under **Fees Transaction Logs**

### What Each Provider Needs

| Provider | Keys to copy |
|---|---|
| **Paystack** | API key and secret key |
| **Flutterwave** | API key, secret key and webhook secret |
| **Stripe** | Publishable key, secret key and webhook secret |
| **Razorpay** | API key, secret key and webhook secret |

Providers have **test keys** and **live keys**. With test keys no real money moves. Change to live keys before parents pay.

For schools in Nigeria, Paystack and Flutterwave are the usual choice. Look up the current fees on the provider's website.

:::danger Keep secret keys secret
Never send them by chat or email, and don't show them in a screenshot. If someone has seen a secret key, create a new one in the provider's dashboard.
:::

---

## Google reCAPTCHA

1. Create a **reCAPTCHA v2** key for your school website in Google's reCAPTCHA console
2. Go to **Settings → System Settings → Third party apis**
3. Paste the site key and secret key, and submit

---

## Troubleshooting

### A Payment Stays Pending

Check the webhook URL in the provider's dashboard, and check that you use live keys everywhere.

### Parents Don't See a Payment Method

Check that its status is **Enable** and that you clicked **Submit**.

---

## Related Reading

- [Accountant Guide](../guides/accountant.md)
- [Fee Relief, Manual Payments & Cheques](../guides/fee-relief-and-manual-payments.md)
