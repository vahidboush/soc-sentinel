#!/usr/bin/env bash
# SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
# Re-import the CURRENT Hatch egress CA into both JDK keystores.
#
# WHY: the sandbox egress proxy MITMs TLS for some hosts (dl.google.com,
# maven.google.com) and its CA ROTATES — observed 2026-12-04: the live CA
# fingerprint changed from 60:74:5C... to 9F:37:C1... within ~10 minutes.
# A one-time keytool import (the 2026-11-24 fix) goes stale, and Gradle /
# Flutter JVM builds then fail with:
#   PKIX path validation failed: ... signature check failed
# Run this script IMMEDIATELY before any JVM build (Gradle, Flutter) and
# retry the build once after a refresh if it fails with PKIX.
# Usage: ./scripts/refresh-java-ca.sh
set -u
CA=/run/hatch/egress-tls/hatch-egress-ca.pem
[ -f "$CA" ] || { echo "refresh-java-ca: CA file not found: $CA"; exit 1; }
FP=$(openssl x509 -in "$CA" -noout -fingerprint -sha256 | cut -d= -f2)
echo "refresh-java-ca: live CA fingerprint $FP"
for JDK in "$HOME/workspace/tools/java-17" "$HOME/workspace/tools/java-21"; do
  [ -x "$JDK/bin/keytool" ] || continue
  "$JDK/bin/keytool" -delete -alias hatch-egress-ca \
    -keystore "$JDK/lib/security/cacerts" -storepass changeit -noprompt >/dev/null 2>&1 || true
  "$JDK/bin/keytool" -importcert -alias hatch-egress-ca -file "$CA" \
    -keystore "$JDK/lib/security/cacerts" -storepass changeit -noprompt >/dev/null 2>&1
  echo "refresh-java-ca: imported into $JDK"
done
