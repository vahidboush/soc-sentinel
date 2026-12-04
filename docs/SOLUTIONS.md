<!-- SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved. — https://github.com/vahidboush/soc-sentinel -->
# Practical Real-World Solutions / راهکارهای عملی و فنی

Data: `data/solutions.json` (10 solutions). In-app: Academy home → Solutions.

Each solution: problem, exact technical steps (Windows + Linux where relevant), verification check, what it stops (ATT&CK mapping), and free/low-budget tools.

1. MFA everywhere (incl. admin/VPN/RDP, phishing-resistant, conditional access) · 2. Patching discipline (CISA KEV priority, 3-day critical deadline, verification) · 3. Least privilege + LAPS + tiered admins · 4. Segmentation + no RDP to the internet + VPN hardening · 5. EDR + Sysmon + SIEM forwarding + alert tuning · 6. Backups 3-2-1 + offline + tested restores · 7. Email security (DMARC/DKIM/SPF, ATP, sandboxing) + phishing simulation · 8. Endpoint hardening (Defender/AppLocker/WDAC, auditd, encryption, USB control) · 9. Cloud hardening (MFA on root, least-privilege IAM, CloudTrail/Azure logs, public-bucket checks) · 10. Incident readiness (IR plan, tabletops, contact tree, evidence preservation, comms plan).

Small-org versions use free tools throughout: Wazuh, Sysmon, Velociraptor, pfSense, OpenVAS, Borg — real-world, not enterprise-only.
