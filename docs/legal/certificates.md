# Certificates: what is allowed and why

Short rules: `CLAUDE.md` → "Certificates and legal limits". This file gives the reasons and the how-to.
Not legal advice: it records Shaun's decisions of 13 Dec 2026.

## 1. What we may issue

| Course type | Certificate? | Result line (CEFR)? | Why |
|---|---|---|---|
| Live course: corporate / in-company, live online, in person | Yes | Optional | Live teaching is not distance learning under the FernUSG. |
| Free self-study course | Yes | **No**, completion only (Shaun, 2026-12-13) | No payment, so the FernUSG does not apply. No score keeps it that way if a course ever becomes paid. |
| Paid self-paced course | **No** | – | Paid + self-paced + progress check = ZFU approval needed before sale. Wait for Shaun's decision (ZFU or reform). |

`scripts/certificates.js` refuses the third row and a result line on self-study.

## 2. Wording (UWG §5)

German law bans advertising that misleads about a qualification. So:

- Title: "Certificate of Completion" / "Teilnahmebescheinigung". "Zertifikat" is also allowed: it is not a protected word.
- Never: Diplom, Diploma, staatlich anerkannt, officially recognised, accredited, official certificate.
- A level only as "Level B2 (internal assessment by englishonline.training)". A level is our own judgement, not an exam result, so no telc, Cambridge, Goethe, IELTS, TOEIC, IHK or ZFU names or logos.
- The issuer is always named: Shaun Trezise / englishonline.training, Koloniestr., Berlin.
- Every certificate and the check page carry the footer: "not a state-recognised qualification and not an official language exam".

The generator rejects banned words in the course title and topics.

## 3. What the certificate shows

Bilingual EN/DE (German at B1). A4 landscape PDF, orange accent that still prints clearly in black and white (Shaun, 2026-12-13).

Learner name · course title · dates · hours in **UE (45 min)** (Shaun, 2026-12-13) · format (live online / in person / self-study) · main topics · optional result line (live courses only) · issuer block · issue date · certificate ID · QR code and check URL · legal footer.

## 4. Where records live and what they hold

- WordPress plugin `wordpress/eot-certificates/` on englishonline.training (Shaun, 2026-12-13).
- Each record: ID, name, course, start, end, issue date, status (valid / withdrawn). Nothing else.
- The check page `englishonline.training/verify/?id=…` shows a record only for an exact ID. IDs have 40 random bits, so nobody can list or guess them. The page is noindex.
- **No names in this repo.** It is public (CLAUDE.md rule 1). The generator refuses an output folder inside the repo.
- Privacy: tell learners at the start of the course that a certificate record (name, course, dates) is kept so employers can check it, and for how long.

## 5. How to issue certificates

1. Write `course.json` and `learners.csv` (one line per learner: `Name` or `Name;B2`) **outside the repo**.
   ```json
   {"title":"Business English Training for Companies","format":"live-online","paid":true,
    "start":"2026-03-02","end":"2026-11-27","hoursUE":40,"topics":["Meetings","Emails"],"issued":"2026-11-30"}
   ```
2. `node scripts/certificates.js course.json learners.csv <folder outside the repo>` → one PDF per learner + `records.json`.
3. Upload `records.json` to the site and run `wp eot-cert import records.json` (or add a record by hand under **Certificates** in WP admin; the title is the ID).
4. Send each learner their PDF.
5. To cancel one: `wp eot-cert withdraw EOT-26-XXXX-XXXX` (or set Status to `withdrawn`). The check page then shows "Withdrawn".

## 6. Going live (Shaun's approval needed: CLAUDE.md rule 7)

1. Back up the site.
2. Upload and activate the plugin.
3. Create a page with the slug `verify` that holds only `[eot_verify]`.
4. Import one test record, scan its QR code, then withdraw it.
