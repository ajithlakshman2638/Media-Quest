# Media Quest: Level 3 Language & Communication EOS

A gamified End of Skill assessment: 3 milestones, 6 studio tasks each, 18 in all. The learner joins VoiceWorks Studio as a junior communication specialist and gets its media ready for the Creative Voices Festival.

## Run it

Open `index.html`. It needs no internet connection, build step or server.

- Built for landscape screens. A phone held upright is asked to turn sideways.
- `index.html?qa=1` adds an **LMS payload** button to the report, for reviewers.
- Reloading starts a new attempt when there is no LMS.

## Tasks

The question, options and answer key come from the EoS rows of the L3 tab in the shared sheet. Wording is unchanged, apart from tidied quote marks.

| # | Task | What the learner does | Source type | Marks |
|---|---|---|---|---|
| 1 | Campaign Builder | Load a film reel into a projector | MCQ | 4 |
| 2 | Complete the Billboard | Lift a plank from a crane into the gap | Drag & Drop | 6 |
| 3 | Upgrade the Campaign | Place a picture on the ad | MCQ | 10 |
| 4 | Newsroom Fact Sorter | Sort three details into the article | True / False | 4 |
| 5 | Breaking News Editor | Feed a plate into the printing press | MCQ | 6 |
| 6 | Fix the News Report | Stretch a red string to a note | MCQ | 10 |
| 7 | Music Review Lab | Put a record on the turntable | MCQ | 4 |
| 8 | Review Enhancement Tool | Stomp on an effects pedal | MCQ | 6 |
| 9 | Missing Review Component | Tune a radio | MCQ | 10 |
| 10 | Build a Pitch Profile | Ride a lift to a floor | MCQ | 4 |
| 11 | Pitch Repair Workshop | Pull down a fault switch | MCQ | 6 |
| 12 | Audience Simulator | Aim a launcher and fire confetti | MCQ | 10 |
| 13 | Podcast Preparation Desk | Roll a drum, then record | MCQ | 4 |
| 14 | Conversation Rescue | Put the next shot on the monitor | MCQ | 6 |
| 15 | Interview Troubleshooter | Move a magnifier over an object | MCQ | 10 |
| 16 | Script Editor | Raise a curtain | MCQ | 4 |
| 17 | Direct the Scene | Cut a take into the film | MCQ | 6 |
| 18 | Mystery Film Director | Record a line into the scene | MCQ | 10 |

**Task 4** scores only where the *least important* detail goes: the beginning counts as TRUE, the end as FALSE. The other two details are kept in the saved state (`activityLog`), not in the LMS payload.

## Question audio and loading bar

Each question is read out on arrival; the options are never read. The options are on screen, but nothing responds until the clip ends. The loading bar in the footer follows the clip's real length, so replacing a file in `vo/` needs no other change.

- Muting silences the question but does not shorten the wait.
- If a clip is missing, blocked or stuck, a timer takes over, so the task always unlocks.
- The speaker button beside the bar replays the question without locking the task again.

To change a line, edit `narration.js` and record a new `vo/<clip id>.mp3`. A missing clip falls back to the browser's own voice.

## Progress and scoring

- Progress depends on completion, not on correct answers. No right or wrong feedback appears before the report.
- An answer can be changed until the learner presses Next. Next locks it, and there is no Back button.
- Marks are 4 / 6 / 10 for Recall, Application and HOTS: 120 in total. Marks, bands and the `ulipsu.eos-result.v1` payload follow the L2 EOS.
- The report has **Review my answers**, which shows the correct answers. Set `showReview` to `false` in `js/content.js` to remove it.

## Before going live

- **LMS submission is a placeholder.** `LMSAdapter.submit` in `js/assessment.js` waits briefly and reports success, but sends nothing. Connect it to your LMS.
- Ask the content team to check the HOTS distractors, as the project summary recommends.

## Files

- `js/content.js`: question bank and scoring settings
- `js/missions.js`: the 18 tasks
- `js/main.js`: screens, navigation, loading bar, report
- `js/kit.js`: drag and tap, sound, background music (`BGM.mp3`), voice
- `css/shell.css`, `css/missions.css`: layout and task styles
- `Assets/Images/`: artwork generated with Codex
- `Assets/Fonts/`, `Assets/Logo/`: from the sample project
