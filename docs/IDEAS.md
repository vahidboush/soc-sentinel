<!-- SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved. — https://github.com/vahidboush/soc-sentinel -->
# Ideas — SOC Sentinel by VahidBoush

**100 ideas by Muse (parent agent).** The user asked for visible ideas — this file is the proof. Status per idea: SHIPPED (v1.0.0), PARTIAL (v1), or versioned for later.

Owner of these ideas: **Muse (parent agent)** — invented for the user, who approved the approach "you create ideas for me". Future agents: keep inventing, not just executing. Add new ideas here with your name and a status, and move shipped ones to ROADMAP.

## Shipped in v1.0.0
1. **SOC Simulator** — interactive timed incident drill (alert → triage → investigate → contain), scored on MTTD/MTTR and accuracy, with debrief. In-app: Home → SOC Simulator (`lib/main.dart`: `SimulatorPage`). v1 has one phishing/PowerShell scenario; more scenarios in v1.0.1+.
2. **ATT&CK Coverage Heatmap** — in-app navigator: 14 tactics × 44 techniques; tap to mark learned → detectable; coverage per tactic and overall. In-app: Home → ATT&CK Coverage Heatmap (`HeatmapPage`). Progress is in-session in v1; saved progress in v1.1.
3. **Offline-first** — ALL content bundled in-app (`assets/data/`), zero network calls. Important for Iran IP / low connectivity. Updates only when the user updates the app. Marked in-app with an offline chip on Home.
4. **Real SIEM-style dark dashboard UI** — the app defaults to a dark SOC-console theme (dark background, teal/green accent) instead of a textbook look.

## Designed, for v1.1 / v2.0
5. **Detection Rule Playground** (v1.1) — write a Sigma rule in-app, see it converted to SPL/KQL/ES|QL, test it against a bundled sample log and see which events match. Design: reuse `data/rules.json` + `data/logs.json`; conversion table for common Sigma fields → SPL/KQL; no execution of user code, pattern matching only.
6. **Log Detective** (v1.1) — paste a sample log; the app walks through what attack it shows and which rule would catch it. Design: format sniffing (Windows Event / syslog / JSON / CEF / LEEF / Suricata EVE / Zeek) + keyword-to-vector mapping from `data/intrusion_vectors.json`. Sample logs only — warn never to paste real sensitive logs.
7. **Skill tree + XP/badges/streaks** (v2.0) — gamified path Tier 1 → Tier 2 → Tier 3 → Lead. XP for lessons, quizzes, labs, simulator runs, heatmap coverage; badges per branch; daily streak. Needs on-device persistence (shared_preferences / local DB) — design first, then build.
8. **Daily Threat Briefing** (v2.0) — inside the app: today's CISA KEV additions, trending ATT&CK techniques, one detection of the day. Needs an update feed: bundle a dated briefing file with each release (offline-first preserved) rather than live fetching; live fetch only as an opt-in later version.

## Open ideas (not yet designed — invent more)
- Timed mock exams (Security+, CySA+, SC-200, Splunk Core) with exam-mode timer and score report.
- Purple-team exercise generator: random technique + lab + detection goal per week.
- SOC shift handover note generator from the day's simulator/quiz activity.
- Persian glossary audio pronunciation (offline TTS is a later-version question, not v1).

## Ideas 9–15 — shipped in v1.0.0 where noted, rest in ROADMAP
9. **Flashcards + spaced repetition** — SHIPPED (v1): glossary + ATT&CK IDs, flip cards, known/unknown queue, offline. Spaced scheduling (SM-2) in v1.1.
10. **Daily Challenge** — SHIPPED (v1): one triage/log/rule question a day (date-seeded), streak shown in-session; saved streaks in v1.1.
11. **Incident Timeline Builder** — SHIPPED (v1): drag events into order, scored investigation order.
12. **SOC Job Interview Prep** — SHIPPED (v1): Tier 1/2/3 questions + model answers, CV/portfolio checklist.
13. **Printable Cheat Sheets** — SHIPPED (v1): Sigma/KQL/SPL/Sysmon/ATT&CK one-pagers, copyable text; PDF export in v1.1.
14. **My Notes + Bookmarks** — PARTIAL (v1): full-text search across everything ships; per-lesson notes + saved bookmarks need persistence — v1.1.
15. **Case-Study Quiz mode** — SHIPPED (v1): "what would you do first?" branching decisions on every real case.

## Ideas 16–25
16. **Organization Security Health Score** — SHIPPED (v1): self-assessment questionnaire → SOC-CMM maturity score + prioritised fix list.
17. **Threat Actor Cards** — SHIPPED (v1): APT/ransomware profiles (attributed, sourced), TTPs, favourite entry, detection.
18. **CVE of the Day** — PARTIAL (v1): KEV focus + top CVEs in the framework data; daily rotation by Infinite Law loop in v1.1.
19. **Phishing Spotter** — SHIPPED (v1): simulated safe emails/SMS, spot the phish, every red flag explained.
20. **SOC Shift Simulator** — v1.1: compressed 8-hour shift, FP flood, real incident at 03:00, handover note, scored. (Simulator in v1 is the single-incident version.)
21. **Incident Report Writer** — PARTIAL (v1): template + structure scoring checklist ships; interactive scoring + model report in v1.1.
22. **Rule Exporter** — PARTIAL (v1): every rule shows its native query as copyable text + conversion hints; one-tap Sigma→SPL/KQL/ES|QL converter in the Playground (v1.1).
23. **Attack Map Simulator** — v1.1: animated attack spread with the detection point at each hop.
24. **Weekly CTF League** — v1.1: weekly challenge (log analysis, rule writing, triage), local leaderboard, solutions revealed after.
25. **Mentor Chat (offline)** — v1.1: ask anything from the bundled knowledge base, answers cite the lesson/rule. Search page in v1 is the foundation.

## Ideas 26–35
26. **SOC Dictionary in your pocket** — SHIPPED (v1): offline search across the FA/EN glossary + word of the day. Pronunciation hints in v1.1.
27. **Alert Fatigue Trainer** — SHIPPED (v1): flood of alerts, only a few real — triage fast without missing the true positive.
28. **Playbook Builder** — v1.1: build your own IR playbook step by step, validated against NIST Rev 3 / PICERL, exportable.
29. **Log Source Coverage Planner** — SHIPPED (v1): tick your log sources, see ATT&CK coverage, blind spots, what to onboard next.
30. **Ransomware Tabletop** — SHIPPED (v1): choose-your-own-adventure incident, decisions change outcome and cost, with Change Healthcare/Colonial lessons.
31. **MITRE Monday** — SHIPPED (v1): one technique deep-dive per week (week-seeded), with detection, hunting query and lab.
32. **SOC Career Map** — SHIPPED (v1): zero → Tier 1 → Tier 2 → Tier 3 → Lead → CISO, with approximate salary bands (flagged approximate, sourced) and certs per step.
33. **Dark SOC Console Theme + Focus Mode** — SHIPPED (v1): dark console theme is the default. Focus mode (full-screen, keyboard shortcuts) in v1.1.
34. **Evidence Locker** — SHIPPED (v1): chain of custody, hashing, timelines — DFIR checklists in the academy.
35. **Family/Small-Business Security Pack** — SHIPPED (v1): SOC knowledge distilled for home and small business.

## Ideas 36–45
36. **Threat Hunting Hypothesis Lab** — SHIPPED (v1): write a hypothesis, app gives data sources, queries and expected results. (Template in academy data.)
37. **SOC Metrics Dashboard (practice)** — v1.1: simulated SOC, tune rules/staffing, watch MTTD/MTTR/FP-rate move.
38. **Zero Trust Builder** — SHIPPED (v1): step-by-step zero-trust plan (identity → device → network → app → data) with a checklist per step.
39. **Cloud Incident Simulator** — v1.1: AWS/Azure/GCP account-takeover in the audit logs.
40. **Password & Secrets Lab** — SHIPPED (v1): how credential theft works (infostealers, stuffing, spraying) and how to kill it — passkeys, vaults, rotation. (In solutions + vectors.)
41. **SOC English** — SHIPPED (v1): the exact English for reports, tickets and calls, EN+FA phrases in the academy.
42. **Weekly Threat Briefing (audio)** — v1.1: short spoken briefing; text version always included.
43. **My SOC Portfolio** — v1.1: completed labs, rules written, simulations passed, certificates — needs saved progress first.
44. **Red vs Blue Scoreboard** — v1.1: purple-team scoring from heatmap + simulator results.
45. **Offline Update Packs** — v1.1: one tap downloads the latest content pack when online; offline everything still works. The Infinite Law in one button.

## Ideas 46–55
46. **SOC Time Machine** — PARTIAL (v1): case studies carry timelines — replay a breach hour by hour; full replay mode in v1.1.
47. **Detection Rule of the Week + Rule Clinic** — SHIPPED (v1): week-seeded rule + why it fires too much and how to tune it (before/after in rules data).
48. **Network Traffic Reader** — PARTIAL (v1): guided Zeek/Suricata log exercises ship; bundled PCAP exercises in v1.1.
49. **Insider Threat Simulator** — v1.1: slow insider signs over weeks, with HR/legal boundaries.
50. **SOC Ethics & Law** — SHIPPED (v1): what an analyst may/may not do — privacy, evidence, reporting duties, EN+FA.
51. **Multi-Device Sync (local)** — v1.1: progress sync via local export/import file — no cloud account, no tracking.
52. **Exam Countdown Planner** — SHIPPED (v1): pick an exam date, app counts down and maps the study plan backwards.
53. **Vulnerability Triage Game** — SHIPPED (v1): rank CVEs by what to patch first; scored against CISA KEV priority.
54. **SOC Glossary Audio** — v1.1: tap a term to hear it (English) with the Persian meaning. Needs an offline TTS path.
55. **Annual SOC Report Generator** — v1.1: "my year in SOC" from progress + the year's threats.

## Ideas 56–65
56. **SOC Escape Room** — v1.1: chain 5 clues from 5 log sources before time runs out.
57. **Threat Intel Feed Reader** — SHIPPED (v1): how to read a CTI report — actor, TTPs, IOCs, confidence — annotated template in the academy.
58. **Backup & Recovery Drill** — SHIPPED (v1): ransomware-day restore drill (order + clock + business pressure) as a tabletop in solutions.
59. **SOC Keyboard Dojo** — v1.1: drills for the 20 fastest triage actions.
60. **My First SIEM** — PARTIAL (v1): guided Wazuh/Elastic lab steps ship; step-by-step checks in v1.1.
61. **Attack Technique of the Day** — SHIPPED (v1): technique of the day card (date-seeded, text). Animated in-app explanation in v1.1.
62. **SOC Book Club** — v1.1: one book/paper a month (public, legal sources), lessons distilled EN+FA.
63. **Incident Cost Calculator** — SHIPPED (v1): org size + downtime + data type → estimate from IBM/DBIR figures (flagged as estimates, sourced).
64. **Secure Coding for SOC** — SHIPPED (v1): SQLi/XSS/SSRF from the defender's side, vulnerable vs fixed code pairs.
65. **SOC Wellness** — SHIPPED (v1): burnout is a SOC risk — shift health, alert-fatigue management, handover discipline, "stop and breathe" mode.

## Ideas 66–75
66. **SOC Apprentice Mode** — v1.1: the app plays the senior reviewing your triage call.
67. **Log Line of the Day** — SHIPPED (v1): one log line a day — benign or malicious, and why — 60 seconds.
68. **Vendor Comparison Lab** — SHIPPED (v1): same attack in Splunk vs Sentinel vs Elastic, side by side (content in academy).
69. **SOC Disaster Week** — v1.1: a week of escalating incidents as one connected story campaign.
70. **My Detection Library** — v1.1: the user's own rules, versioned in-app, tested against sample logs.
71. **Threat Hunting Field Notes** — SHIPPED (v1): notebook template (hypothesis, data, findings, next hunt), exportable as a report.
72. **SOC for Managers** — SHIPPED (v1): short track for non-technical bosses.
73. **AI Threats Module** — SHIPPED (v1): deepfakes, AI phishing, prompt injection, model theft — detection and defence (vector + academy content).
74. **OT / ICS Security Basics** — SHIPPED (v1): factories, power, water — SOC thinking for industrial systems, Stuxnet as the founding case study.
75. **SOC Graduation Project** — SHIPPED (v1): capstone — full simulated SOC week (triage, hunt, IR, report) + in-app completion certificate "SOC Sentinel Academy by VahidBoush" (clearly not an accredited exam certificate).

## Ideas 76–85
76. **SOC War Room** — v1.1: local turn-based incident command with limited people and time.
77. **False Positive Detective** — SHIPPED (v1): prove an alert is a false positive with evidence — the hardest SOC skill.
78. **YARA Rule Builder** — v1.1: guided YARA writing with live tests (Playground extension).
79. **SOC History Museum** — SHIPPED (v1): Morris Worm 1988 to today, each attack with its lesson (academy timeline).
80. **My SOC Lab Budget Planner** — SHIPPED (v1): home lab at free / $100 / $500 with exact parts and software.
81. **Threat Briefing for Executives (one page)** — SHIPPED (v1): one-page brief template + how to write for bosses.
82. **SOC Sleep & Shift Science** — SHIPPED (v1): evidence-based night-shift tips, in the Wellness track.
83. **API Security for SOC** — SHIPPED (v1): BOLA, broken auth, rate limits, OWASP API Top 10 from the SOC side.
84. **Mobile SOC** — SHIPPED (v1): Android/iOS security for analysts — what logs exist and what the gaps are (the research flagged this gap; taught honestly).
85. **SOC Sentinel Hall of Fame** — v1.1: the user's milestones wall, kept locally (needs saved progress).

## Ideas 86–95
86. **SOC Analyst Daily Planner** — SHIPPED (v1): a real shift plan — check first, hunt, tune, hand over — as a daily checklist.
87. **Breach Notification Drill** — SHIPPED (v1): write the notification under time pressure, with legal/regulatory notes (template + exercise).
88. **Threat Intel Confidence Trainer** — SHIPPED (v1): rate an IOC/report high/medium/low confidence and learn why.
89. **SOC Tool of the Week** — SHIPPED (v1): week-seeded tool deep-dive (install, first query, first detection).
90. **Linux Forensics Basics** — SHIPPED (v1): bash history, systemd, cron, auth logs, with a practice guide.
91. **Windows Forensics Basics** — SHIPPED (v1): EVTX, Prefetch, Shimcache, Amcache, registry — defender's view.
92. **SOC Salary & Job Market** — SHIPPED (v1): roles, skills demanded, how to get hired with no experience — flagged as approximate.
93. **Incident Debrief Theatre** — v1.1: watch a scripted incident go wrong, then fix the decisions.
94. **My SOC Checklist Library** — SHIPPED (v1): every checklist in one place (triage, IR, handover, patching, backup test).
95. **SOC Sentinel 100** — SHIPPED (v1): the 100 things every SOC analyst must know — a numbered master list to check off, zero to expert, the spine of the academy.

## Ideas 96–100
96. **SOC Mentor Matching (in-app guide)** — SHIPPED (v1): how to find a real mentor, what to ask, how to keep the relationship.
97. **Threat Landscape by Industry** — SHIPPED (v1): banking vs health vs energy vs retail — threats, priorities, cases per industry.
98. **SOC Automation Cookbook** — PARTIAL (v1): 5 copy-paste SOAR recipes ship with safety checks; 20 recipes in v1.1.
99. **SOC Sentinel Podcast (in-app audio)** — v1.1: short episodes per topic, text transcript always included, offline.
100. **The Infinite Loop Dashboard** — SHIPPED (v1): one screen showing the Infinite Law live — what is new, what was added this version, what is next. (The Home/Academy dashboard is this screen.)

---
**Total: 100 ideas by Muse (parent agent).** The user asked "why don't YOU give any ideas?!" — this file is the visible proof. Keep inventing: ideas 101+ go here next.
