<!-- SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved. — https://github.com/vahidboush/soc-sentinel -->
# Organization Intrusion Vectors & Countermeasures

Top-level module: app → Home → "Organization Intrusion Vectors & Countermeasures" (VectorsPage); data in `data/intrusion_vectors.json`; coverage in `data/detection_coverage.json`; framework spine in `data/framework.json`.

## Coverage (v1, 16 vectors)
Phishing/spearphishing (T1566, incl. QR quishing, HTML smuggling), exploit public-facing app (T1190), valid accounts (T1078), external remote services (T1133), supply chain (T1195), drive-by (T1189), content injection (T1659), hardware additions (T1200), removable media (T1091), trusted relationship (T1199), cloud misconfiguration (T1078.004), insider threat, AI phishing/deepfakes (T1566), zero-day (T1190), web injection SQLi/XSS (T1190), MFA fatigue (T1078).

## Per vector (all EN+FA)
How it works · real examples/CVEs · log evidence · detection rule ID · SIEM use case · prevention · detection · response/containment · lab · quiz.

## Framework spine
NIST CSF 2.0 (Govern, Identify, Protect, Detect, Respond, Recover) + MITRE ATT&CK (full 14-tactic chain) + SOC-CMM maturity + NIST SP 800-61. Breach data: DBIR (human element ~62–68%, phishing ~16%, vuln exploit ~31% in 2025, third-party ~48%), IBM 2025 (AI phishing ~16%), ~90 zero-days in 2025. Enterprise SIEMs detect on average only ~24% of ATT&CK techniques — so every rule is mapped per technique + log source (see `detection_coverage.json`).

## Planned (v1.0.1+)
Vishing/smishing, infostealers, API abuse, SSRF, LOLBins, CISA KEV entries — from the pending research pack.
