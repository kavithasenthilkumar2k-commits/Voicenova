# VoiceNova — device and accessibility test checklist

Use BIS IS 17802 Part 1 as the ICT accessibility requirement reference and Part 2 for conformance assessment. The following is a practical test plan, **not** a mapped or certified conformance report. Record device, OS version, screen number, result, defect, screenshot if safe, and remediation.

| Area | Test task | Expected result |
|---|---|---|
| Launch/setup | Complete all three methods then skip an optional question | Q&A, free text and recognized voice remain visible in review; optional skip does not block progress |
| Persistence | Kill/reopen app after changes | Saved profile, phrases, favourites, routines and selected contacts remain |
| Navigation | Visit all 37 screens on small and large devices | No cut-off or unreachable controls; Back and Home are clear |
| Global controls | Scroll a long category and activate Listen/Read aloud | Header controls remain accessible; no automatic speech |
| Picture board | Star several items and phrases as caregiver | Favourites appear first in the relevant category; other categories unchanged |
| Mixed input | Select I and Home, add/clear words and speak | Multiple plausible interpretations, explicit user confirmation, no action or speech without selection |
| Personal photos | Choose gallery picture, restart, remove picture | Image persists in app sandbox; selected image removed on deletion |
| Understand | Enter complex text, compare original with simple version | Text, picture sentence and audio are available; facts/warnings checked against original |
| Guidance | Step through routine, play optional picture sequence | Single step at a time; reduced-motion static mode works |
| Understanding check | Choose incorrect, correct, or skip | Supportive feedback; no blocking requirement |
| Conversation | Capture a conversation with consent and review transcript | No assumed intent; summaries and replies require review |
| Audio & wake phrase | Deny then grant speech permission; try hesitant words | Fallback to typing/pictures; wake phrase only in active foreground session |
| Audio retention | Enable storage, record, play, delete | User can see recording state and delete stored file |
| Contact permission | Deny, then grant / limit permissions | Permission denial graceful; only selected contacts persisted; name/number search matches |
| Dialer | Select trusted contact, cancel then confirm | No call on cancellation; system dialer only after explicit confirmation |
| Notifications | Deny/grant notifications, schedule and remove future reminder | Local entry saved; notifications only if permission granted; canceled reminder does not fire |
| Visual accessibility | Largest device font size, app larger text, high contrast | Controls reflow and stay readable; measure contrast on actual screens |
| Motor accessibility | Switch access, keyboard/assistive device, repeated taps | Reachable controls, clear focus and adequate touch targets; no timing requirement |
| Screen reader | TalkBack and VoiceOver, particularly pictures and favourites | Meaningful names, selection states, focus order and spoken status |
| Privacy | Disable cloud requests, delete recordings and reset app | No VoiceNova backend calls while off; local data deletion verified |
| Offline | Airplane mode after setup | Offline picture board and rule workflows remain available; device speech service limitations explained |
| AI optional | With consent and secured backend, try vague and negated input | No invented details or automatic responses; original remains visible; fallback on failure |

Run this with intended users and caregivers, with permission and accommodations. Collect feedback and revise before an accessibility audit.
