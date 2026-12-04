<!-- SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved. — https://github.com/vahidboush/soc-sentinel -->
# SOC Sentinel Academy / آموزشگاه کامل

Data: `data/academy.json`. In-app: the home tab is the Academy ("Academy / آموزشگاه").

## Structure
- **7 faculties** (SOC Operations, SIEM Engineering, Detection Engineering, Threat Hunting, DFIR, Red Team for defenders, Leadership), each with levels Beginner → Intermediate → Advanced → Expert/Lead.
- **Core program:** the 24-session / 6-phase SOC course (`data/lessons.json`). Every lesson has objectives, theory EN+FA, worked examples, sample logs, quiz, lab and homework.
- **Study plan:** 24 weeks, zero → SOC analyst → SOC lead (Weeks 1–2 basics … Weeks 19–24 SOAR, compliance, exams, capstone).
- **Teacher mode:** lesson plans, teaching notes, class flow — a teacher can run a class from the app.
- **Learning system:** enrolment/progress per student, prerequisites (faculty levels), skill tree (SOC Sentinel 100 checklist), XP/badges/streaks (in-session in v1; saved progress in v1.1), timed mock exams (v2.0), final exam + capstone.
- **Certificate:** in-app completion certificate "SOC Sentinel Academy by VahidBoush" with build ID — clearly NOT an accredited exam certificate; it does not replace Security+, CySA+, SC-200 or any vendor certification.
- **Extras:** interview prep, cheat sheets, career map, wellness, ethics & law, zero trust builder, SOC for managers, family/small-business pack, SOC English, history museum, salary (approximate, flagged), lab budget planner, checklist library, industry landscapes, automation cookbook, secure coding, hunting field notes, evidence locker, mobile SOC gap (taught honestly), mentor guide, API security, Windows/Linux forensics.

## Shipped academy features in v1
Academy home, faculties, study plan, teacher mode, career map, SOC 100 checklist, case studies + case quiz, solutions, flashcards, daily (challenge / word / log line / technique / tool / rule), timeline builder, health score + coverage planner, phishing spotter, cheat sheets, training games (alert fatigue, vuln triage, cost calculator, ransomware tabletop, FP detective, confidence trainer), interview prep, exam countdown planner, full-text search. Simulator + ATT&CK heatmap live on the Academy home.
