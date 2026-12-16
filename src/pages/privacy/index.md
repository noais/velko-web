---
layout: ../../layouts/Document.astro
title: Velko — Privacy Policy
description: How Velko, the water sports gear rental app, collects, uses and protects your data.
heading: Privacy Policy
lastUpdated: 16 December 2026
lang: en
alternate:
  href: /pt/privacidade/
  label: Ler em português
---

<!--
  Source: velko-server/docs/legal/PRIVACY_POLICY.md, plus the website section and
  details kept from the previous page. Keep the Portuguese version
  (src/pages/pt/privacidade.md) saying the same, and keep the App Store
  privacy answers and the Google Play Data safety form consistent with it.
-->

Velko connects people who rent water sports gear with the riders, schools and shops who lend it. To do that it has to know who you are, what you list and book, and what you say to the people you rent with. This page explains what that is, who else handles it, and how to get it deleted. It is available in English and Portuguese ([português](/pt/privacidade/)).

## Who is responsible

**David Miguel Ferreira Unip. Lda** (NIPC 516583166), Rua das Escolas 26, 3840-065 Calvão, Portugal, is the controller of your personal data under the GDPR. Contact: **hello@velko.win**, or by post at the address above.

Velko is not required to appoint a data protection officer (GDPR Art. 37): its core activities don't involve large-scale regular monitoring of people or large-scale processing of special categories of data. Write to the address above about anything in this policy.

## What Velko collects

- **Account.** Your email address and display name, from the way you sign in: Apple, Google, or a one-time email code. If you hide your email with Apple, we only see Apple's relay address.
- **Terms acceptance.** Which version of the Terms you accepted and when, and your confirmation that you are 18 or over.
- **Listings.**
  - What you describe, your photos, price, deposit (and whether it is taken in the app or at pickup), and availability, and the pickup point.
  - Photos are re-encoded on your phone before upload, so the location, time and device details your camera records are never sent.
  - Listings show an approximate area, rounded to about 1 km. The exact pickup point is shared only with a renter whose booking you accepted.
- **Seller details (owners only).**
  - Your legal name, tax identification number and country, address, and date of birth (private owners).
  - For businesses, also phone, the trader certification and, if given, the trade register number. For a business, the tax identification number is its VAT number.
  - These are never shown to other users. We use them to report owners' income to the Portuguese Tax Authority (DAC7, Decreto-Lei 41/2023), and to know who offers gear on the marketplace. If you set up a school or shop profile, your business name, type and website are public.
- **Bookings and payments.**
  - Gear, dates, prices, fees, deposits, the Terms version, your checkout safety confirmation, and the status of every booking.
  - Payments (Multibanco, MB WAY and card) are handled by Stripe; we never see your card number. For MB WAY, the phone number you enter goes to Stripe to send the request and isn't stored by Velko. For Multibanco, we show the reference Stripe creates and give Stripe your email for the payment instructions.
  - The handover PIN of a booking, kept with the booking so it can be checked at pickup, and whether and when it was used.
  - If you lend gear, Stripe collects the identity and bank details it needs to pay you (see "Stripe" below). We receive your Stripe account identifier and payout status.
- **Billing details (optional).** Your tax number (NIF), name and country, and for a business its address, if you add them in Profile to have them on Velko's invoices. They are copied onto each invoice when it is made. For a business in another EU country, we check its VAT number with the European Commission's VIES service and keep the answer with the invoice.
- **Conversations and the rental record.**
  - Messages and photos you send.
  - Pickup and return checks, including whether each photo was taken with the in-app camera or chosen from your library.
  - The other person's agreement or disagreement with a check, problem reports, damage claims and their outcome, reviews you write, and reports you file.
- **Moderation.** Reports about you or by you, the decisions taken and the notices sent.
- **Your device.**
  - A push notification token, if you turn notifications on.
  - **Crash and diagnostic reports**, sent automatically when the app crashes or freezes (and, on iPhone, when it uses unusual amounts of battery or storage): what went wrong inside the app, the device model, and your app and OS versions. On iPhone they come from Apple's MetricKit; on Android, from the app's own crash and "app not responding" reporting. Reports sent while you're signed in are linked to your account. We use them only to find and fix problems.
- **Location (Android only, optional).** If you allow it, the Android app uses your **approximate (coarse) location** once to search near you. It is not stored by Velko. The iOS app doesn't use your device location.
- **Saved searches (optional).** If you ask to be told about new gear, the sport, the kind of gear and the place of each search you save. We use them only to send you that notification.
- **Calendar link (optional).** If you add your rentals to your own calendar, Velko makes a private link that shows your confirmed rentals (the gear, the dates and the area) to whoever has it. Keep it to yourself. Replacing it in Settings makes the old one stop working.
- **Anonymous usage statistics (optional).** Only if you say yes when the app asks. They aren't tied to you: see "Anonymous usage statistics" below.

### What you must give, and what is optional

- **Required for an account:** an email address (or an Apple or Google account), a display name, and your acceptance of the Terms with the 18+ confirmation. Without them we can't open an account.
- **Required to book:** the booking details and the checkout safety confirmation. To pay: a Multibanco reference, an MB WAY phone number or a card, entered with Stripe. A card is also needed for a deposit held in the app. A deposit the owner takes at pickup is paid to the owner directly; Velko records only its amount and never processes that payment.
- **Required to lend:** the listing details and pickup point, your seller details (we must collect them for DAC7, and listings can't go live without them), and a Stripe payout account.
- **Optional:** billing details (a business needs them for an invoice it can deduct), a profile photo, a business profile, messages and photos beyond what a rental needs, reviews, reports, push notifications, location on Android, saved searches, the calendar link, and anonymous usage statistics. You can use Velko without them.

### Where data comes from other than you

- **Apple or Google**, when you sign in with them: your name and email address (or Apple's relay address).
- **Stripe**: whether your payout account is verified and can receive payouts, and the status of payments and card disputes.
- **Other users**: messages they send you, their checks of gear you handed over or received, damage claims, reviews of you, and reports about you or your listings.

## Anonymous usage statistics (optional)

The first time you open the app, Velko asks whether you want to share anonymous usage statistics. If you say no, or haven't answered, nothing is sent. You can change your answer at any time in the app: Profile → Settings → Share anonymous usage.

If you say yes, the app sends Velko counts of what was used, for example that a listing was opened or that step 3 of listing gear was reached. Each count carries:

- the name of the event, from a short fixed list;
- whether the app is the iPhone or the Android one, and its version;
- a random number that is made new each time the app starts and is never stored on your phone;
- up to a few short details, such as the sport.

It does not carry your account, your name or email, a device or advertising identifier, your location, or anything you typed. The counts are stored in Velko's own database (Supabase, in the EU), not sent to an analytics company, and can't be tied back to you or to your account. They are deleted after 13 months.

## What Velko does not do

- No advertising and no advertising identifiers.
- No third-party analytics or tracking SDKs, and no tracking across other apps or websites.
- No selling or renting your data.
- No access to your contacts, and no precise or background location.

## Why it is used

<div class="table-wrap">

| Purpose | Legal basis |
| --- | --- |
| Account, listings, bookings, payments, messages, rental records, notifications | Performance of the contract (Art. 6(1)(b)) |
| DAC7 reporting to AT, invoicing and accounting records | Legal obligation (Art. 6(1)(c)) |
| Identifying who offers gear (seller and trader details), so renters know whether they rent from a business and the marketplace stays safe | Performance of the contract (Art. 6(1)(b)) and legitimate interests (Art. 6(1)(f)) |
| Handling reports and moderation notices (DSA Arts. 16–17) | Legal obligation (Art. 6(1)(c)) |
| Deciding deposit claims, preventing fraud and abuse (including rate limits), crash and diagnostic reports to fix defects | Legitimate interests (Art. 6(1)(f)) |
| Recording your 18+ confirmation and Terms acceptance | Legitimate interests (proving the contract) |
| Push notifications; approximate location on Android | Your consent, given through your phone's permission prompt |
| Saved searches and the calendar link, which you set up yourself | Performance of the contract (Art. 6(1)(b)) |
| Anonymous usage statistics | Your consent, given in the app (Art. 6(1)(a)) |

</div>

Velko is a micro or small enterprise, so the trader-traceability duty of the Digital Services Act (Art. 30) doesn't apply to it (Art. 29). It still asks business owners for those details, on the bases above.

**Withdrawing consent.** You can turn off notifications or location at any time in your phone's settings (iPhone: Settings → Velko; Android: Settings → Apps → Velko → Permissions or Notifications). That doesn't affect anything done before, and the rest of the app keeps working. You can stop sharing anonymous usage statistics in the app: Profile → Settings → Share anonymous usage.

**Automated decisions.** Velko doesn't make decisions about you based solely on automated processing that have legal or similarly significant effects (GDPR Art. 22). Reports, damage claims under review and account suspensions are decided by a person. Automated limits on how often you can send messages, file reports or make requests only make you wait.

## Who else handles it

Each of these providers processes data for us to run the service:

- **Supabase** (EU region, Ireland): database, file storage and sign-in.
- **Apple**: Sign in with Apple, and push notifications to iPhones through the Apple Push Notification service.
- **Google**:
  - Google sign-in.
  - Push notifications to Android phones through Firebase Cloud Messaging.
  - Maps and approximate location search in the Android app (Google Maps SDK and Google Play services).
- **Our email delivery provider**: sign-in codes and service emails.
- **Invoicing.** Velko issues the invoices and credit notes for its fees in the Portuguese Tax Authority's own invoicing service (Portal das Finanças), and emails them to you. When volume makes it worthwhile, Velko will issue them through **InvoiceXpress** (Portugal), certified invoicing software, instead; this policy will say so. An invoice carries your billing details if you gave them, or "Consumidor Final" if you didn't. The Tax Authority receives every invoice in any case, as Portuguese law requires.

Velko's **accountant** receives the invoices to keep Velko's accounts, under their professional duty of confidentiality. The **European Commission's VIES service** and the tax authority of the business's country receive an EU business's VAT number when we check it.

**Forecasts.** The wave, wind and water forecasts on gear pages in Portugal come from IPMA, the Portuguese Institute for Sea and Atmosphere. Velko's server asks IPMA for the forecast of a listing's public area; nothing about you or your phone is sent to IPMA.

**Stripe** processes rental payments (Multibanco, MB WAY and card), deposits and owner payouts. For identity checks of owners (Stripe Connect onboarding), fraud prevention and its own legal obligations, Stripe is an **independent controller**, not a processor for us. See [Stripe's Privacy Policy](https://stripe.com/privacy) and, for owners, the [Stripe Connected Account Agreement](https://stripe.com/legal/connect-account).

**Portuguese Tax Authority (AT)** receives the annual DAC7 report about owners. Other EU tax authorities may receive it through AT. We also disclose data to courts or authorities when the law requires it.

**Push notification previews.** A new message notification shows its first line of text. This passes through Apple's or Google's push service. You can turn previews off in your phone's notification settings.

### Transfers outside the European Economic Area

Some providers are based in, or can access data from, the United States:

- **Supabase, Inc.** (our data is stored in the EU; support and operations staff may access it from the US)
- **Stripe, Inc.**
- **Google LLC** (sign-in, Firebase Cloud Messaging, Google Maps)
- **Apple Inc.** (Sign in with Apple, push notifications)
- our email delivery provider, where it is based outside the EEA

These transfers rely on the EU–US Data Privacy Framework where the provider is certified under it, and otherwise on the European Commission's Standard Contractual Clauses. Ask us for a copy of the relevant safeguards at the address above.

### What other users see

- **Everyone:** your display name, your profile photo if you add one, rating, listings and reviews, and whether you lend as a private person or a business (with the business name).
- **The other person on a rental:** your messages and rental record.
- **A renter whose booking you accepted:** your exact pickup point.

## How long it is kept

<div class="table-wrap">

| Data | Kept for |
| --- | --- |
| Account, listings, saved items | Until you delete your account |
| Saved searches | Until you remove them or delete your account |
| Calendar link | Until you replace it or delete your account |
| Anonymous usage statistics | 13 months. They can't be tied to you, so deleting your account doesn't remove them |
| Profile photo | Until you change or remove it, or delete your account. The old file is deleted within a day or two |
| Messages and handover/return photos of a rental, and the handover PIN record | 36 months after the rental ends, then deleted |
| Damage claim and condition-report photos, condition reports, and the text of claims and replies | 36 months after the rental ends and any claim or card dispute about it is settled. Never while one is still open. Claim amounts and outcomes are kept as accounting records. |
| Chats about a listing that never became a booking | 12 months after the last message |
| Bookings, payment records, fee invoices | 10 years (Portuguese accounting and tax law) |
| Billing details in Profile | Until you remove them or delete your account. The copies on invoices are kept with the invoices. |
| Seller details | Until you delete your account. If they were used for a rental reportable under DAC7, 10 years after your last rental. |
| Reports and moderation notices | 36 months after the report is made (notices: after they are sent); undecided reports until decided |
| Crash and diagnostic reports | 90 days, including after you delete your account |
| Terms acceptances | While your account exists, then as long as the bookings they relate to |

</div>

## Deleting your account

1. Open Velko.
2. Go to Profile.
3. Tap **Delete account**.

Deletion is immediate. If you have a rental in progress, finish or cancel it first. Unanswered requests are withdrawn for you. You can also email us from your account's address; [Delete your account](/delete-account/) explains both ways.

**What is removed:**

- your login, email, avatar, listings and listing photos
- pickup addresses, saved gear and notification tokens
- photos you sent in chats
- business details
- seller details, unless they were used for a rental reportable under DAC7
- your Sign in with Apple authorisation

**What happens to your messages:** their text is replaced with "Message deleted".

**What is kept:** records of rentals you took part in. This covers the payments, reviews, claims and handover photos attached to them. They are kept for the periods above, so the other person keeps their record and Velko meets its legal obligations. Your name on them is replaced with "Deleted user". Seller details used for a rental reportable under DAC7 are kept for 10 years after your last rental.

## Your rights

You can ask for:

- a copy of your data, including in a portable format
- correction or deletion
- restriction of how it is used

You can also object to processing based on legitimate interests, and withdraw consent at any time (see above).

Email **hello@velko.win** from the address on your account, and we'll respond within a month. If you're not satisfied, you can complain to the Portuguese data protection authority, [CNPD](https://www.cnpd.pt), or the authority where you live or work.

## This website

The Velko pages at velko.win are a static website hosted on GitHub Pages. Like any web host, GitHub records technical request data (such as your IP address, browser and the page requested) in its server logs to deliver and secure the site; see [GitHub's privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

The public website sets no cookies, uses no analytics or trackers, and loads its fonts from the same server rather than from a third party. Access to a private preview may use a separate sign-in layer provided by the preview platform. The download link at /get/ only checks, inside your browser, whether you're on an iPhone, iPad or Android phone to open the right store; nothing is sent to us. Email links open your own email app; anything you send us is handled as described above.

## Age

Velko is for adults. You must be 18 or older, and you confirm this when you accept the Terms. If we learn that an account belongs to someone under 18, we close it.

## Changes

If this policy changes, we publish the new version here with a new date, and announce significant changes in the app.
