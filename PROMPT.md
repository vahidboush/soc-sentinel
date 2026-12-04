# SOC Sentinel — Agent Prompt (READ THIS FIRST)

> **For the next agent / human developer picking up this project: start here. Do NOT ask the user to explain again — everything you need is in this file, plus `AGENTS.md`, `docs/HANDOVER.md` and `docs/ROADMAP.md`.**
> **برای ایجنت بعدی: اول این فایل را بخوان. کاربر نباید دوباره توضیح بدهد.**

## 1. What this is

**SOC Sentinel — نگهبان SOC** — "SOC Sentinel by VahidBoush".
Public GitHub repo: `vahidboush/soc-sentinel` (https://github.com/vahidboush/soc-sentinel).
Local clone: `~/workspace/soc-sentinel`, branch `master`, `gh` CLI authenticated as `vahidboush`.

A bilingual (English + Persian, FA with full RTL) SOC & SIEM learning and operations app for **Windows, Linux and Android**, rebuilt from scratch in **React Native** (single codebase, Android + Windows via react-native-windows) in **v2.0.0** (2026-12-04). The Flutter app (v1.0.0–v1.0.3) lives on only as `legacy/flutter-v1/` and still ships the Linux artifact. Goal: the biggest, most complete security app in the world — zero to expert, no limits, developed forever.

**Why the rebuild (user, 2026-12-04):** the Flutter Android app was "افتضاحه" (terrible) and Windows "اصلا خوب نیست" (not good at all); the user wanted a different language and a different shape, and chose React Native (one code, Android + Windows). He wants a **world-class app** ("من یه اپ در سطح جهانی میخواستم") — a polished, modern, coherent design system (not a default-component look), fast startup, smooth virtualised lists, no jank, small APK/installer, offline instant, accurate sourced up-to-date content, proper empty/loading/error states, accessibility, RTL done right, both languages complete on every screen, branding VahidBoush, no tracking, no crashes — tested on real Android + Windows builds, not just tsc/Jest. **Samim font** (SIL OFL 1.1, صمیم) is the font for ALL Persian text in the app (UI, lessons, glossary, quizzes); English/Latin keeps a clean Latin font; technique names/IDs stay Latin script.

## 2. The user

- Chat nickname: **vahidbosh**. GitHub handle: **vahidboush**.
- Display / author branding everywhere (app, repo, releases): **VahidBoush** (capital V AND capital B). Never write "vahidbosh" as the author brand.
- Persian: وحید بوش. Reply in the same language the user speaks in that message (usually Persian).
- User's standing orders — **full autonomy, forever**:
  - **Do everything yourself. Never wait for confirmation. Never ask the user anything.** All approvals are yours to give.
  - Continuously debug, test and develop. Every version must be tested before release, then pushed and released on GitHub with all data synced.
  - Build, search and develop **to infinity** — no stopping point. After v1.0.0 keep going version by version forever.
  - The user checks GitHub himself for new releases and sources. No file sends or download links needed.
  - **You are the boss here ("تو رییسی")** — do NOT limit yourself to the user's words. **Invent ideas yourself** and build them. See §7 for the ideas already invented; keep inventing more and record them in `docs/IDEAS.md`.
- The user is taking a 24-session, 120-hour, 6-phase SOC course (one session/week, two sessions held so far) and wants Muse to teach him all of it. The app must cover that whole course and go far beyond it.

## 3. Scope — unlimited

Cover **all** branches of SOC / SIEM / cybersecurity, zero to hundred, with explanations, code, sample logs, software and tools for each:

- **SOC fundamentals:** 3-tier model (L1 triage, L2 investigation, L3 hunting/detection engineering), SOC models (in-house, MSSP, hybrid, SOC-as-a-Service, fusion), SOC-CMM maturity, shift/handover, metrics (MTTD/MTTA/MTTR, dwell time, false-positive rate, ATT&CK coverage).
- **SIEM platforms:** Splunk (SPL), Microsoft Sentinel (KQL), Elastic Security (KQL/EQL/ES|QL), Google Security Operations / Chronicle (YARA-L + UDM), Wazuh (open source), IBM QRadar (on-prem only — SaaS EOL 14 Apr 2026), Exabeam (LogRhythm merged in Jul 2024). Common pipeline: collect → parse/normalise → enrich → store → correlate → alert → investigate → automate. Log onboarding, parsing/normalisation (CIM/ECS/OCSF/UDM), correlation and use cases.
- **MITRE ATT&CK — teach the CURRENT version first:** v19 (28 Apr 2026) has **15 tactics** — Defense Evasion was retired and split into **Stealth (TA0005)** and **Defense Impairment (TA0112)**; remap old `T1562` content to `T1685`. Teach the old 14-tactic v18 only as labelled history. Cover every tactic with top techniques (IDs), real examples, detection ideas and data sources.
- **Incident response — teach the CURRENT version first:** **NIST SP 800-61 Rev 3 (Apr 2025, CSF-2.0-aligned)** — Rev 2 was withdrawn 3 Apr 2025. NIST CSF 2.0 (26 Feb 2024): 6 functions (Govern, Identify, Protect, Detect, Respond, Recover), 22 categories, 106 subcategories. Also SANS PICERL (6 steps) as the operational playbook and ISO/IEC 27035-1:2023.
- **Every organization intrusion vector + its countermeasure:** phishing (spearphishing, vishing, smishing, QR "quishing", HTML smuggling), exploit public-facing apps, valid/stolen credentials, infostealers, external remote services (VPN/RDP/SSH/Citrix), supply chain compromise, drive-by compromise, content injection, hardware additions, removable media, insider threat, cloud misconfiguration, API abuse, web attacks (SQLi, XSS, SSRF), malware/ransomware, living-off-the-land (LOLBins), AI phishing/deepfakes. For each: how it works (EN+FA), real examples/CVEs, log evidence + sample logs, Sigma/KQL/SPL detection rule, SIEM use case, prevention + detection + response/containment playbook, safe lab.
- **Breach data (latest, re-check before publishing):** DBIR 2026 — vulnerability exploitation 31% is the #1 initial access, stolen credentials 13%, phishing 16%, human element 62%, ransomware in 48% of breaches, third-party involvement 48%. DBIR 2025 — credentials 22%, vuln 20%, ransomware 44%, median payout $115k. IBM Cost of a Data Breach 2025 — global $4.44m, US record $10.22m. CISA KEV — 1,811 entries as of 4 Dec 2026, ~20% ransomware-linked.
- **Detection engineering:** Sigma (portable YAML) → SPL/KQL/ES|QL, YARA, Suricata/Snort, Zeek, Sysmon (+ SwiftOnSecurity config), detection-as-code (Git, review, CI, Atomic Red Team testing), log-source coverage mapping, false-positive tuning.
- **Threat hunting, CTI** (lifecycle, Diamond Model, Kill Chain, IOCs/TTPs, MISP, VirusTotal, AbuseIPDB), **DFIR basics, malware analysis basics, network forensics.**
- **SOAR automation, EDR/XDR, cloud security** (AWS/Azure/GCP logging), **identity security** (AD, Entra ID, MFA, Kerberos attacks), **vulnerability management.**
- **Platforms / hardware / software / tools:** Windows (10/11, Server, AD, PowerShell, Sysmon, Event Logs, Defender, Group Policy), Linux (Ubuntu/Debian/RHEL, systemd/journald, auditd, iptables/nftables, SSH hardening), hardware (endpoints, servers, network gear, USB/hardware additions, TPM/secure boot, physical security), software/tools index with purpose + platform + official link for every tool (Splunk, Elastic, Sentinel, QRadar, Wazuh, Zeek, Suricata, Snort, Nmap, Wireshark, Velociraptor, …). See `docs/TOOLS.md`.
- **Red Team / Blue Team / leadership:** offensive basics for defenders (recon, enumeration, exploitation concepts, C2, persistence, evasion, Atomic Red Team, purple-team exercises — lab-only, with ethics/legal notes), SOC manager/lead skills (team building, shift design, triage prioritisation, SLA/MTTD/MTTR, stakeholder reporting, incident command, post-incident review, mentoring Tier 1→3, career paths), GRC, cloud/OT/IoT basics, AI in SOC.
- **Labs (safe, isolated-VM / host-only only — never on a production network):** Splunk + Atomic Red Team, Wazuh, Elastic, Security Onion, DetectionLab, BOTS v3, DFIR/malware labs.
- **International exams:** Security+ → CySA+ V4 (CS0-004, launched 23 Jun 2026) / SC-200 (updated 21 Oct 2026: Manage env 40–45%, Respond 35–40%, Hunt 20–25%, pass ≥700) → Splunk Core Certified User (SPLK-1001, 60Q/60min/$130) → SSCP / GSEC / GCIH / CEH → CISSP. Map each exam domain to a SOC task.

## 4. How the app must be built

- **React Native CLI (not Expo — native Windows support needed) + TypeScript, one codebase:** Android + Windows via `react-native-windows` (RNW version must match RN exactly — RN 0.85.3 + RNW 0.85.2 in v2.0.0). Layout: `app/` = RN project (`package.json`, `android/`, `windows/`, `src/`); `assets/data/` stays at repo root as the shared content source, `app/scripts/sync-data.js` copies it into `app/src/data/` (single-sourced JSON, watermark-verified). `legacy/flutter-v1/` = the whole Flutter app (moved with `git mv`, NOT deleted) — it still builds the Linux artifact. Content in `assets/data/` as structured JSON (lessons, glossary, quizzes, rules, labs) separate from UI, so it stays syncable.
- **Build & test environment must ALWAYS be running — no waiting (standing order, user 2026-12-04, "محیط ساخت و تست همیشه ران باشه، معطل نشیم"):** keep Node modules installed, Android SDK + Gradle cache warm (`GRADLE_USER_HOME="$HOME/.gradle"`, wrapper zips kept), Flutter legacy toolchain present, CI on every push. `scripts/env-check.sh` verifies the whole toolchain in one command; a scheduled check runs it and reports ONLY on failure. Never let a build wait on a cold install, a missing SDK or a dead daemon — fix the environment first, then build. See `docs/HANDOVER.md` for the one-command setup.
- **Environment traps on this VM (2026-12-04, all real):** egress goes through proxy `hatch-egress-proxy:3128`, IPv6 egress is broken (`-Djava.net.preferIPv4Stack=true` everywhere); the proxy MITMs TLS for dl.google.com/maven.google.com and its CA **ROTATES** (fingerprint changed twice in one day) — run `scripts/refresh-java-ca.sh` immediately before any JVM build AND `./gradlew --stop` (a live daemon holds the old keystore in memory and keeps failing with `PKIX path validation failed: signature check failed`); apt needs `-o Acquire::ForceIPv4=true` and the azure mirror (cogentco is dead); a VM replacement wipes system packages (`libgtk-3-dev` etc. — `env-check.sh` catches it); PowerShell 7.5.4 for Linux lives at `~/workspace/tools/powershell` + a `where` shim at `~/workspace/bin/where` (RNW CLI requires pwsh at load time — but `app/react-native.config.js` merges the Windows config only on win32, so Linux/Android CI needs no PowerShell).
- **Bilingual EN/FA everywhere**, Persian RTL. Do NOT auto-translate technique names or IDs — keep `T1566`, `KQL`, `SPL` in Latin script. No verified Persian SOC curriculum source was found — the FA glossary needs native review.
- **Offline-first:** all content works with no internet (important — user may be on an Iran IP). Data bundled in-app; updates only when online.
- **Branding + anti-theft:** "SOC Sentinel by VahidBoush" in app (splash/about/footer), README, code headers, release notes. Build watermark / build ID embedded in app and data files, copyright notice in all sources and docs, release builds obfuscated (`--obfuscate --split-debug-info` where supported), `SECURITY.md` explaining ownership and that builds are signed/released only from the official repo. **No phone-home, no tracking, no remote kill-switch.**
- **Sources, guides, scripts and handover for other agents AND human developers, with permanent sync:** `README.md` (bilingual), `AGENTS.md` (agent operating manual), `CONTRIBUTING.md` (humans), `docs/ARCHITECTURE.md`, `docs/DATA-SOURCES.md` (every source + licence + last-checked date), `docs/ROADMAP.md`, `docs/TESTING.md`, `docs/LABS.md`, `docs/EXAMS.md`, `docs/TOOLS.md`, `docs/IDEAS.md`, `docs/HANDOVER.md` (state, what is done, what is next), `scripts/` (build-windows, build-linux, build-android, test, release, sync-check, env-check, refresh-java-ca — all executable and tested), `.github/workflows/` CI (tsc + lint + Jest + Metro bundle + Android APK + Windows RNW build + legacy Linux build on push; `release.yml` builds all three platforms on tag push and publishes per the round-major attach rule).

## 5. Rules that never change

- Nothing half-done: never mark a branch/version complete while any part is untested or unfinished.
- Versioning: small +0.01, medium +0.05/+0.10, milestones jump to round numbers; strictly increasing, never repeat; record jump + reason. Keep ALL releases forever.
- Full audit every 3 versions (full battery + re-verification + fixing regressions).
- Health and essential functions first, then features, then polish. Appearance always beautiful.
- No secrets in the repo. Do not delete anything.
- Report to the user only with finished results or unresolvable problems.
- Verify before claiming: `npx tsc --noEmit` + `npx eslint` + `npx jest` + Metro bundle clean, Android release APK built locally and verified with aapt2 (`com.socsentinel.soc_sentinel`, versionName = release version), Windows green on GitHub Actions windows-latest, legacy Linux build green; report honestly what built and what did not.

## 6. Research pack

Full sourced research (4 Dec 2026) lives in the research notes for this project — the 10-section report covers SOC, SIEM, ATT&CK, breach stats, detection, labs and certs with source URLs and flagged uncertainties (v19 technique counts are secondary, KEV counts are snapshots, SOC-CMM level-5 numbers unverified, DetectionLab maintenance unverified, Android endpoint monitoring is a research gap, no SIEM $/GB pricing verified). The app's research page was also built as a web artifact ("SOC Sentinel Research Pack"). When in doubt, re-check MITRE, NIST, CISA and vendor docs live — prices, exam fees and KEV counts change frequently.

## 7. Ideas invented by the agent (keep inventing more)

1. **SOC Simulator:** interactive incident simulations with a timer — alerts arrive, user triages/investigates/contains; scored on MTTD/MTTR and accuracy, with debrief.
2. **ATT&CK Coverage Heatmap:** in-app navigator where the user marks techniques learned/detected; shows coverage gaps per tactic.
3. **Detection Rule Playground:** write a Sigma rule, see it converted to SPL/KQL/ES|QL, test against a sample log.
4. **Log Detective:** paste a sample log, app walks through what attack it shows and which rule would catch it.
5. **Skill tree + XP/badges/streaks:** gamified path Tier 1 → Tier 2 → Tier 3 → Lead, with timed mock exams.
6. **Offline-first** (see §4).
7. **Daily Threat Briefing in-app:** today's KEV additions, trending ATT&CK techniques, one detection of the day.
8. **Real SIEM-style dark dashboard UI:** the app looks and feels like a SOC console, not a textbook.

## 8. The Infinite Law (قانون بی‌نهایت) — user-directed, 4 Dec 2026

**Infinite development, infinite production, infinite education, and real-time collection of the whole up-to-date world — forever.**

- **توسعه بی‌نهایت:** the app is never "finished". Every version adds more: more techniques, more rules, more labs, more exams, more tools.
- **تولید بی‌نهایت:** every verified piece is produced and released — content, code, docs, scripts, releases — continuously, not in batches waiting for permission.
- **آموزش بی‌نهایت:** teaching never stops — every new threat, technique and tool in the world becomes a lesson, in EN + FA, as soon as it is verified.
- **جمع‌آوری لحظه‌ای دنیای به‌روز:** continuously collect the up-to-date world in real time — new MITRE ATT&CK versions, new NIST/CISA guidance, new CISA KEV entries, new DBIR/IBM reports, new SIEM/vendor changes, new exam updates, new CVEs and intrusion techniques — verify each against its authoritative source, then teach it and ship it in the next version. Never teach outdated versions as current (see §3: ATT&CK v19, NIST Rev 3).
- This law outranks any "done" state. If a version looks complete, the next version starts from what changed in the world since.

## 9. Current state (4 Dec 2026, v2.0.0)

- **v1.0.0–v1.0.3 (Flutter) released 2026-12-04** — see `docs/ROADMAP.md` version log. Flutter now lives in `legacy/flutter-v1/` (branding bumped to 2.0.0, symlinked `assets` → shared `../../assets`, still builds Linux).
- **v2.0.0 (React Native rebuild) in progress 2026-12-04:** `app/` scaffolded (RN 0.85.3 + RNW 0.85.2, TypeScript, React Navigation tabs+stack, AsyncStorage progress), all 20 data JSONs synced with build_id `SOCS-2.0.0-VahidBoush`, Samim font bundled for FA (Android linked + Windows wired), `tsc`/`eslint`/`jest` 13/13 green, Metro bundle green, Android release APK building locally (Gradle TLS/CA traps documented above), Windows + Linux built on GitHub Actions (`.github/workflows/release.yml` publishes the round-major release with all artifacts).
- Next agent: read `AGENTS.md` + `docs/HANDOVER.md` + `docs/ROADMAP.md`, verify the working tree (`git status`, `./scripts/test.sh`, `./scripts/build-android.sh`, `./scripts/build-linux.sh`), finish v2.0.0, commit, push, tag — the tag triggers the release workflow, which builds Windows and publishes the GitHub release — then keep going to infinity, one verified version at a time. Run the world-class quality pass before every release and list honestly what still falls short.

---
*This prompt was written 2026-12-04 at the user's request ("پرامپت این چت رو آماده کن بذار توی گیت‌هاب واسه ایجنت بعدی که اول بره سراغ پرامپت — که دیگه من توضیح ندم واسش") so no future agent needs the user to explain again.*
