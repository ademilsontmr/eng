---
title: "How Passkeys Work and Why Phishing Fails Against Them"
description: "Passkeys replace passwords with a pair of cryptographic keys. See what happens at sign-in, why fake sites get nothing and what if you lose your phone."
topic: cybersecurity
pubDate: 2026-12-28T01:13:03Z
guide: true
image:
  src: ../../../assets/illustrations/articles/how-passkeys-work.webp
  alt: "A passkey drawn as a red key above a phone, pointing at the real web page and not at the faded copy beside it"
sources:
  - title: "W3C: Web Authentication (WebAuthn) Level 3"
    url: https://www.w3.org/TR/webauthn-3/
  - title: "NIST: SP 800-63B-4, authentication and authenticator management"
    url: https://pages.nist.gov/800-63-4/sp800-63b.html
  - title: "CISA: implementing phishing-resistant multifactor authentication (2022)"
    url: https://cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf
  - title: "FIDO Alliance: passkeys"
    url: https://fidoalliance.org/passkeys/
  - title: "Apple Support: about the security of passkeys"
    url: https://support.apple.com/en-us/102195
keyPoints:
  - "A website keeps only your public key. The private key stays with your device or passkey provider."
  - "Each passkey is tied to one website's domain, so a look-alike site cannot use it."
  - "Losing a phone need not lock you out, but your backup and recovery options matter."
faq:
  - q: "Does a website get my fingerprint or face?"
    a: "No. The check happens on your own device. The website only receives a signed reply that says whether you were verified."
  - q: "Can I use a passkey on a computer that does not have it?"
    a: "Often, yes. The computer can show a QR code that you scan with your phone. Bluetooth confirms that the two devices are near each other."
  - q: "What is the difference between a synced and a device-bound passkey?"
    a: "A synced passkey is copied to your other devices through a cloud service. A device-bound passkey never leaves one device, such as a hardware security key."
  - q: "Do passkeys replace two-step verification?"
    a: "They can. A passkey proves that you hold a device, and with user verification it also asks for a PIN or a biometric. That gives two factors in one step."
---

You get a message saying your account is locked. The link opens a page that looks exactly like your bank. You type your password, then the six-digit code from your phone. The page was fake, and whoever runs it passes both to the real bank within seconds.

A **passkey** stops this attack. It is a sign-in credential with no secret for you to type into a website. Your device proves that it holds a key, and that key only works with the real website.

## Two keys instead of one secret

A password is a shared secret. You know it, and the website has to store something that lets it check your answer.

A passkey uses **public-key cryptography**, which means a pair of linked numbers:

- The **private key** creates signatures. It stays with your device or the service that stores your passkeys.
- The **public key** can only check those signatures. The website stores it, and it is not a secret.

Each account on each site gets its own pair. If attackers copy a website's database, they find public keys, which cannot be used to sign in. There is also no password that you might have reused somewhere else.

The technology follows an open standard called **WebAuthn**, published by the World Wide Web Consortium (W3C). The FIDO Alliance, an industry group, uses the name passkeys for these credentials.

## What happens when you sign in

1. The website sends a **challenge**, a fresh random number.
2. Your browser tells the authenticator which site is asking. The authenticator is the phone, computer or security key that holds your passkey.
3. You approve with a fingerprint, a face scan, a PIN or a pattern.
4. The authenticator signs a reply that covers the challenge and the site.
5. The website checks the signature with your public key.

The challenge is what makes an old reply useless. WebAuthn requires it to be random and to match the one the website sent. It recommends at least 16 bytes. That is 128 bits, or about 3.4 × 10^38 possible values.

## Why a fake site gets nothing

When you create a passkey, it is tied to the website's domain name, the part of the address that the site owns. The browser and the authenticator both enforce this. A passkey made for `yourbank.example` will not be offered to `yourbank-login.example`, however convincing the page looks.

This matters because it does not depend on you noticing anything. The US National Institute of Standards and Technology (NIST) defines **phishing resistance** that way: the protection must work without relying on the user's attention.

Codes that you type fail that test. NIST says passwords and one-time codes are not phishing-resistant, because a fake site can simply relay what you enter.

## The math that does not help codes

A six-digit code has 1,000,000 possibilities. NIST's guidelines allow no more than 100 failed attempts in a row before a service disables that sign-in method. Someone guessing blindly would have, at most:

**100 ÷ 1,000,000 = 0.01%, or 1 chance in 10,000**

That is good protection against guessing. It does nothing against the fake bank page, because the attacker does not guess. You hand over the right code yourself.

| Sign-in method | Main weaknesses |
| --- | --- |
| Password alone | Phishing, guessing, reuse, database theft |
| Password plus text message code | Phishing, SIM swap, flaws in phone networks |
| Password plus app code | Phishing |
| Passkey or security key | Depends on device security and account recovery |

A **SIM swap** is when someone persuades a mobile carrier to move your number to their SIM card. In an October 2022 fact sheet, the US Cybersecurity and Infrastructure Security Agency (CISA) called FIDO/WebAuthn the only widely available phishing-resistant authentication. It described text message codes as a last resort, though any second step is better than none.

## What happens if you lose your phone

It depends on where the passkey lives.

**Synced passkeys** are copied through a cloud service, such as a phone maker's password manager or a separate one. Set up a new device with the same provider and they come back.

Apple, for example, syncs them through iCloud Keychain, encrypted with keys that Apple does not know. If every device is lost, recovery needs the Apple Account password, a reply to a text message and the passcode of the old device. After ten failed attempts, the recovery record is destroyed. Other providers have their own rules, so read them before you need them.

**Device-bound passkeys** stay on one piece of hardware. Nothing can copy them to a new one, so register a second security key or keep another way into the account.

## What passkeys cannot do

A passkey protects the sign-in. It does not fix everything around it.

- **A weaker back door.** If a site still accepts your password, attackers can still try to phish it. The same applies to a sloppy account recovery process.
- **Your cloud account.** With synced passkeys, the account that syncs them becomes very important. NIST lists break-ins to that account and its recovery process as threats.
- **Sharing.** Some providers let people share passkeys, which means another person can use them.
- **Very strict requirements.** Because synced keys can be copied, NIST does not allow them at its highest assurance level. That calls for a key that cannot be exported.

Passkeys also rest on the kind of public-key mathematics that a large quantum computer would one day threaten. No such machine is publicly known to exist, and the replacement methods are covered in [post-quantum cryptography](/engineering-software/post-quantum-cryptography-explained/).

## How to start

Begin with the accounts that can reset all the others, usually your email and the account that syncs your passkeys. Look for "passkey" or "security key" in the security settings.

Then check three things. Where is the passkey stored? How would you get in without this device? Does the account still accept a weaker method that you could turn off?

Sign-ins are one layer of security. Machines need others: see [how PLCs work](/robotics-automation/how-plcs-work/) for the controllers that factories keep apart from office networks. Passkeys use signatures to prove who you are, which is a different job from [encryption](/guide/glossary/#encryption), the scrambling of data.
