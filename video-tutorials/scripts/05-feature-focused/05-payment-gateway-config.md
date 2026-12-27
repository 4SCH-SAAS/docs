# Connect a Payment Provider

| | |
|---|---|
| **Series** | Single Tasks |
| **For** | School Admins |
| **Length** | About 1:10 (minutes:seconds) |
| **Goal** | Connect Paystack or another provider, so that parents can pay online |
| **Guides** | [School Administrator Guide](https://docs.4sch.com/guides/school-admin/), [Integrations](https://docs.4sch.com/reference/integrations/) |

## Before Recording

- Use the demo school with invented names. Never show real students, parents, passwords or keys
- Use test keys only, and blur them anyway
- Compare every screen with the guides above. If a label has changed, follow the screen

## Script

**0:00 to 0:05:** 4SCH logo and the title of the video. No voice.

### Scene 1: What You Need

**Time:** 0:05 to 0:20

**Visual:** Logos or names: Paystack, Flutterwave, Stripe, Razorpay

**Voice:** To take online payments, you need an account with a payment provider, such as Paystack or Flutterwave. The money goes to your school's account there, not to 4SCH.

### Scene 2: Enter the Keys

**Time:** 0:20 to 0:30

**Visual:** **System Settings → Payment Settings**, currency, keys blurred, status enabled

**Voice:** Open Payment Settings and choose your currency. Copy the keys from your provider's website, and enable the provider.

### Scene 3: The Webhook

**Time:** 0:30 to 0:45

**Visual:** Webhook URL on the page, pasted into the provider's dashboard

**Voice:** Now copy the webhook address from this page into your account at the provider. This is how 4SCH learns that a payment has arrived. Without it, payments can stay pending.

### Scene 4: Test It

**Time:** 0:45 to 0:55

**Visual:** Small payment, then **Fees Transaction Logs**: **Succeed**

**Voice:** Submit, and test it with a small payment. It must show as succeed in the transaction log.

### Scene 5: Keep Keys Secret

**Time:** 0:55 to 1:05

**Visual:** Text on screen: "Never send a secret key by chat or email"

**Voice:** Never send your secret key to anyone, and don't show it in a screenshot.

**1:05 to 1:10:** 4SCH logo with **docs.4sch.com**. No voice.
