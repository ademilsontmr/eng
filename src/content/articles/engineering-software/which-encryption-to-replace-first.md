---
title: "P-256, Ed25519 and DSA: Which Encryption to Replace First"
description: "A US statement of December 30 names the algorithms to migrate first. See the list, the NIST deadlines for P-256 and RSA, and how to check your own keys."
topic: cybersecurity
pubDate: 2026-12-31T14:10:20Z
news: true
image:
  src: ../../../assets/illustrations/articles/which-encryption-to-replace-first.webp
  alt: "Encryption keys on a belt: three red ones next in line to be replaced, then two white ones and a blue one"
sources:
  - title: "NIST: US government follow-up joint statement on PQC (December 30, 2026)"
    url: https://www.nist.gov/news-events/news/2026/12/usg-follow-joint-statement-post-quantum-cryptography
  - title: "NIST CSRC: cryptographic algorithm transition timelines"
    url: https://csrc.nist.gov/projects/crypto-transitions/timelines
  - title: "NIST: FIPS 204, the ML-DSA signature standard"
    url: https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.204.pdf
  - title: "IETF: RFC 8032, the Ed25519 signature algorithm"
    url: https://www.rfc-editor.org/rfc/rfc8032.txt
  - title: "IETF: RFC 7748, the X25519 and X448 curves"
    url: https://www.rfc-editor.org/rfc/rfc7748.txt
  - title: "IETF: RFC 8247, algorithm requirements for IKEv2"
    url: https://www.rfc-editor.org/rfc/rfc8247.txt
  - title: "W3C: Web Authentication (WebAuthn) Level 3"
    url: https://www.w3.org/TR/webauthn-3/
  - title: "White House: Executive Order 14412 on cryptographic attacks"
    url: https://www.whitehouse.gov/presidential-actions/2026/06/securing-the-nation-against-advanced-cryptographic-attacks/
keyPoints:
  - "DSA, old Diffie-Hellman groups and pairing-based cryptography should be dealt with immediately."
  - "NIST now deprecates P-256 and Ed25519 and disallows them for new protection after 2027."
  - "Start by listing where each algorithm is used, then rank systems by value and exposure."
faq:
  - q: "Is P-256 broken?"
    a: "The statement does not say so. It reports findings that pose a risk and ranks DSA, the old Diffie-Hellman groups and pairing-based methods as more vulnerable. NIST calls P-256 deprecated, not yet disallowed."
  - q: "Can I move from P-256 to P-384 instead?"
    a: "Only as a stopgap. NIST deprecates P-384 after 2028 and plans to disallow it for new protection after 2032. The lasting replacements are the post-quantum standards."
  - q: "Do these rules bind private companies?"
    a: "The statement strongly encourages the private sector to move. The binding deadlines in Executive Order 14412 concern federal systems, and the order also asks for a proposed rule covering federal contractors."
  - q: "Are the new post-quantum standards affected by the findings?"
    a: "NIST says it has assessed the recent research and remains confident in the security of its post-quantum standards."
---

A website that offers passkeys usually asks your device for one of a few signature methods. The web standard for passkeys says that sites wanting to work with many devices should include at least three: Ed25519, ES256 (which uses the curve P-256) and RS256 (which uses RSA). On December 30, 2026, two of those three turned up on a US government list of algorithms to replace sooner.

The short answer to "what first?" is this: deal with **DSA, old Diffie-Hellman groups and pairing-based cryptography immediately**, then move off **P-256, Ed25519 and other curves like them** quickly. The statement came from the Office of the Director of National Intelligence, the Office of the National Cyber Director, the NSA, CISA and NIST.

## What changed on December 30

On December 2, the government had said that mathematical discoveries by US "frontier SI labs", meaning leading developers of advanced AI, pose a risk to some traditional public-key cryptography. The new statement says that assessment has not changed, and adds which algorithms to take first.

**Public-key cryptography** is the family of methods that let strangers agree on a secret key and check digital signatures. The statement does not describe the discoveries themselves, so nothing here says how an attack would work or how much computing it needs.

The background is in our explainer on [post-quantum cryptography](/engineering-software/post-quantum-cryptography-explained/), the replacement methods designed to resist quantum computers as well as ordinary ones.

## The list, in order of urgency

| Algorithm on the list | What it does | What the statement asks |
| --- | --- | --- |
| DSA | Digital signatures | Mitigate immediately |
| Deprecated Diffie-Hellman groups, such as IKE groups 22, 23 and 24 | Agreeing on a key | Mitigate immediately |
| Elliptic curve pairing-based cryptography | Special schemes built on an extra curve operation | Mitigate immediately |
| Prime-field elliptic curves other than P-384 or P-521, such as P-256 and Ed25519 | Key agreement and signatures | Transition quickly |

IKE is the Internet Key Exchange, which sets up keys for many virtual private network (VPN) tunnels. Group 22 uses a 1024-bit number, and the IKE rules already said it must not be used. Groups 23 and 24 use 2048-bit numbers, and the same rules said they should not be used. So an old VPN profile is a good place to look first.

X25519, another curve used to agree on keys, is not named. It works over a prime field of size 2^255 − 19, so the statement's wording appears to include it. That reading is ours, not a line in the statement.

"Mitigate" does not have to mean a finished replacement. The statement lists three routes: switch to an approved method, add controls that stop attackers from reaching the weak one, or add layers of protection until the update can be made.

## The dates NIST attached

NIST also published a new table of deadlines. It uses two words with precise meanings. **Deprecated** means still allowed but carrying some risk. **Disallowed** means no longer allowed for that purpose.

| What | Status now | What comes next |
| --- | --- | --- |
| DSA signing | Disallowed | Old signatures can still be verified |
| P-256, Ed25519 and other curves under 384 bits | Deprecated | Disallowed after December 31, 2027 |
| RSA of 2048 bits or more, P-384, P-521 | Acceptable | Deprecated after December 31, 2028; planned to be disallowed after 2032 |
| ML-KEM, ML-DSA, SLH-DSA (post-quantum) | Acceptable | No end date listed |

"Disallowed" has one exception called legacy use. You can still check an old signature or recover an old key, but you cannot create new protection that way.

One detail matters for engineers. After the date, a P-256 key exchange can still be one ingredient of a **hybrid** that combines it with an approved method such as ML-KEM. A signature can also remain as one half of a dual signature. An attacker then faces the new method too.

Note that RSA is not on the statement's priority list, although NIST has dates for it too. The statement does not explain the order.

## Why the new keys change your design

The replacements rest on different mathematics. ML-KEM and ML-DSA are built on problems about lattices, which are regular grids of points in many dimensions. Their signatures and keys are much larger. An Ed25519 public key is 32 bytes and its signature is 64. For ML-DSA-65, the parameter set NIST recommends by default, the figures are 1,952 and 3,309 bytes.

Take a firmware update that carries one public key and one signature:

- Ed25519: 32 + 64 = **96 bytes**
- ML-DSA-65: 1,952 + 3,309 = **5,261 bytes**
- Ratio: 5,261 ÷ 96 = **about 55 times more**

Now suppose a slow radio link moves 1,000 bits per second, an example value. The extra 5,165 bytes are 41,320 bits, or about **41 extra seconds**, before any protocol overhead. On office broadband nobody would notice. On a battery sensor, someone has to check the radio budget, the memory buffers and the packet size limits.

Controllers in factories deserve the same look, because they can stay in service for many years. Our guide to [how PLCs work](/robotics-automation/how-plcs-work/) explains what these devices do.

## Where to start this week

The statement says to put high-value assets first when the algorithm and exposure are the same. It also names other things to weigh: how weak the algorithm is, how long the data must stay secret, whether a key underpins trust or sign-in, whether the system faces the internet and how long the change will take.

1. **Make an inventory.** Look at certificates, VPN settings, SSH keys, code signing, firmware and login systems.
2. **Flag the immediate items.** Search for DSA keys and IKE groups 22 to 24.
3. **Read your certificates.** With the free OpenSSL tool, run `openssl x509 -in certificate.pem -noout -text` and find "Public Key Algorithm". A P-256 certificate shows `id-ecPublicKey` and, below it, `prime256v1`, another name for P-256.
4. **Rank the rest.** An internet-facing signing key goes ahead of an internal test server.
5. **Ask suppliers** when their products will support the post-quantum standards, and write it into new purchases.

Federal agencies have extra dates. Executive Order 14412, signed in June 2026, calls for high-value and high-impact systems to use post-quantum key establishment by December 31, 2030, and post-quantum signatures by December 31, 2031.

## What this does not mean

The statement reports no break-in to anyone's account, and it is no reason to drop your passkeys. A passkey still stops fake sites, for the reasons in [how passkeys work](/engineering-software/how-passkeys-work/). The change falls mostly on whoever builds and runs the systems: sites, software makers and network teams.

It also does not mean swapping every algorithm overnight. Moving to P-384 buys limited time, since NIST marks it as deprecated after 2028. If a system must be touched once, plan it so the algorithm can be changed again without rebuilding the product.
