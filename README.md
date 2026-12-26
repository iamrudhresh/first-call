# First Call

Voice practice for new electricians. A customer calls with a problem, you say how you would fix it, and the app tells you what you missed, safety steps first.

Built for the Learn a New Skill track of the Sarvam Year-End Hackathon.

**Try it: https://first-call-puce.vercel.app**

## Why

About 43 people a day died of electrocution in India in 2024 (15,861 in the year, [NCRB](https://www.ncrb.mha.gov.in/uploads/files/Table17allindia1.pdf)). That count covers everyone, not only electricians. In a survey of 789 Tamil Nadu homes, local electricians who may not be licensed did 51% of repairs ([CAG, 2026](https://www.cag.org.in/sites/default/files/database/1.%20Electrical%20Safety%20Report.pdf)). In Karnataka, 18% of male and 16% of female ITI graduates had on-the-job training during their course ([tracer study](https://dgt.gov.in/sites/default/files/2024-05/Tracer%20Study%20of%20ITI%20Graduates%20in%20the%20state%20of%20Karnataka.pdf)).

The landing page shows this evidence. Its numbers and sources are in `problem.mjs`. We have not measured whether First Call reduces accidents.

## Run it

You need Node 22.9 or later and a Sarvam API key. There is nothing to install.

1. Copy `.env.example` to `.env` and put your key after `SARVAM_API_KEY=`.
2. Run `npm start`.
3. Open http://localhost:4300 in Chrome or Edge.

## How Sarvam is used

| Product | Job |
|---|---|
| Sarvam's latest TTS model | Acts the customer's call. Recorded once and kept as `call-*.mp3` |
| Bulbul (text to speech) | Speaks the feedback after each answer |
| Saaras (speech to text) | Turns the learner's spoken answer into text |
| Sarvam 105B | Checks which steps the learner mentioned |

The correct steps are fixed in `scenario.mjs`. The model only marks each one as said or not said, and must quote the learner's words. The code ignores a quote that is not in the answer.

## Audio and video

All media files sit in the main project folder.

| File | What it is |
|---|---|
| `call-fan-ta.mp3`, `call-fan-en.mp3` | The customer with the fan problem |
| `call-switch-ta.mp3`, `call-switch-en.mp3` | The customer with the sparking switch |
| `test-answer-ta.wav`, `test-answer-en.wav` | AI-spoken sample answers to the fan call, for testing |
| [`demo-checkpoint-2.webm`](demo-checkpoint-2.webm) | 15-second demo sent for Checkpoint 2 |

Every voice in these files is AI-generated.

## Branches

- `main` is the live app. It changes only when a release is agreed.
- `dev` collects finished features.
- `feature/...` holds one feature each, and joins `dev` through a [pull request](https://github.com/iamrudhresh/first-call/pulls?q=is%3Apr).

## Status

- Two calls: a ceiling fan that hums but does not spin, and a kitchen switch that sparks.
- Tamil and English.
- The fan steps are based on public repair guides ([PCBSync](https://pcbsync.com/ceiling-fan-capacitor/), [Grab the Hammer](https://grabthehammer.com/ceiling-fan-not-working/)). The safety steps for the switch follow safe isolation guidance ([SELECT](https://select.org.uk/common/Uploaded%20files/Technical/FreeDownloads/Best_Practice_Guide_2.pdf)). Its two repair steps are common practice and have no source yet. A working electrician has not reviewed them yet.
- Practice only. It does not replace training.

## Limits online

The live site allows about 30 uses an hour per visitor, so nobody can spend all the Sarvam credit. A spoken answer counts as two. There is no limit on your own computer.

## Tests

`npm test` runs against a stand-in for Sarvam, so it uses no credits.
