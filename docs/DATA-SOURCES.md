<!-- SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved. — https://github.com/vahidboush/soc-sentinel -->
# Data Sources — last checked 2026-12-04

Every fact in `assets/data/` traces to one of these. If a source changes, update the JSON and this file together.

| Source | Used for | URL |
|---|---|---|
| SOC study guide / @Socsiembot_bot teaching material, 2026-11-30 | The user's SEMATEC course book «جزوه نهایی SOC» (176 pp, 20 chapters, 24 sessions / 6 phases / 120 h) + cheat sheet. Merged in v1.0.1: official 6-phase course names + guide-chapter map in `lessons.json`; +16 glossary terms (SPF/DKIM/DMARC, Kerberos attacks, Pyramid of Pain, AMSI, DNSSEC, Fast Flux, TGT, LOLBAS); +7 cheat sheets (DNS, email, IDS vs IPS, PowerShell IDs, Kerberos, hunting steps, crypto); +6 quiz questions from the guide's 20-question final exam (answers verified against the guide). The guide's tactic list (TA0001–TA0011 incl. Defense Evasion) is pre-v19 and was NOT merged — the app keeps ATT&CK v19. PDFs are NOT copied into the repo. | Local files (not in repo): `~/workspace/your_files/soc-study-guide/soc-study-guide-complete.pdf`, `soc-cheatsheet.md` |
| MITRE ATT&CK **v19** (28 Apr 2026) | 15 tactics; Defense Evasion retired → Stealth (TA0005) + Defense Impairment (TA0112); T1562 → T1685. v18 kept as labelled history. | https://attack.mitre.org/ |
| NIST CSF 2.0 | Govern/Identify/Protect/Detect/Respond/Recover | https://www.nist.gov/cyberframework |
| NIST SP 800-61 **Rev 3** (Apr 2025) | Incident response phases (Rev 2 withdrawn 3 Apr 2025); SANS PICERL; ISO/IEC 27035-1:2023 | https://csrc.nist.gov/pubs/sp/800/61/r3/final |
| Verizon DBIR **2026** (and 2025) | DBIR 2026: vuln exploit 31% #1, stolen creds 13%, phishing 16%, human element 62%, ransomware 48%, third-party 48%. DBIR 2025: creds 22%, vuln 20%, ransomware 44%, median payout $115k | https://www.verizon.com/business/resources/reports/dbir/ |
| CISA KEV | Known exploited vulnerabilities: 1,811 entries as of 4 Dec 2026, ~20% ransomware-linked | https://www.cisa.gov/known-exploited-vulnerabilities-catalog |
| IBM Cost of a Data Breach 2025 | Global $4.44m, US record $10.22m; AI phishing/deepfakes ~16% | https://www.ibm.com/reports/data-breach |
| IBM Cost of a Data Breach 2025 | AI phishing/deepfakes ~16% | https://www.ibm.com/reports/data-breach |
| CISA | KEV, advisories, ICS guidance | https://www.cisa.gov/ |
| SANS | SOC, DFIR and detection guidance | https://www.sans.org/ |
| SigmaHQ | Sigma rule format | https://github.com/SigmaHQ/sigma |
| YARA | YARA rules | https://github.com/YARA-Rules/rules |
| CompTIA / Microsoft / Splunk | CySA+ V4 (CS0-004, 23 Jun 2026); SC-200 updated 21 Oct 2026 (pass ≥700); Splunk Core SPLK-1001 (60Q/60min/$130) | Vendor exam pages |
| Microsoft Learn | Sentinel, Defender, Sysmon, KQL, SC-200 | https://learn.microsoft.com/ |
| Splunk / Elastic / IBM / Wazuh docs | SIEM platforms | Vendor sites in `data/tools.json` |
| OWASP | Top 10 web risks | https://owasp.org/www-project-top-ten/ |
| FIRST CVSS / NVD | Vulnerability scoring and CVE IDs | https://www.first.org/cvss/ · https://nvd.nist.gov/ |

Licences: MITRE ATT&CK content is used under its terms with attribution; Sigma/YARA rule formats are open; vendor docs are referenced by link, not copied. All log samples are synthetic/anonymised. CVE IDs cited: CVE-2021-44228 (Log4Shell), CVE-2023-34362 (MOVEit), CVE-2024-21762 (Fortinet), CVE-2024-21893 (Ivanti).
