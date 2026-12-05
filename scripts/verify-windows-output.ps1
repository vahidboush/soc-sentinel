# SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
# Verify the Windows build output is truly portable/offline and launches.
#
# v2.0.0 shipped framework-dependent: the portable zip had
# Microsoft.WindowsAppRuntime.Bootstrap.dll but NO Windows App SDK
# runtime DLLs, so on a machine without the runtime the bootstrapper /
# Deployment Manager tried to obtain it at first launch and the owner
# got a TLS error. v2.0.1 sets WindowsAppSDKSelfContained=true +
# WindowsPackageType=None in the app .vcxproj; this script proves the
# runtime binaries are actually in the output (next to the exe) and
# that the exe starts, stays alive AND renders a non-blank first screen
# (screenshot white-pixel check — v2.0.0 launched to a blank white window
# because gesture-handler/safe-area-context have no Windows native impl;
# fixed in v2.1.0 with App.windows.tsx + navigation.windows.tsx).
# Used by ci.yml + release.yml.
param(
  [Parameter(Mandatory = $true)][string]$BuildDir,
  [switch]$Launch,
  [string]$ScreenshotPath = ""
)
$ErrorActionPreference = "Stop"

if (-not (Test-Path $BuildDir)) { Write-Error "Build dir not found: $BuildDir"; exit 1 }
$buildDirFull = (Resolve-Path $BuildDir).Path
Write-Host "Verifying Windows output: $buildDirFull"
Get-ChildItem $buildDirFull -File | Sort-Object Name | ForEach-Object { Write-Host ("  {0}  {1}" -f $_.Name, $_.Length) }

$exe = Join-Path $buildDirFull "ComSocsentinelSocsentinel.exe"
if (-not (Test-Path $exe)) { Write-Error "Exe missing: $exe"; exit 1 }

# Self-contained Windows App SDK runtime must be app-local (next to exe).
$required = @("Microsoft.UI.Xaml.dll", "Microsoft.WindowsAppRuntime.dll")
foreach ($name in $required) {
  $top = Join-Path $buildDirFull $name
  if (-not (Test-Path $top)) {
    $found = Get-ChildItem $buildDirFull -Recurse -Filter $name -File -ErrorAction SilentlyContinue
    if ($found) { Write-Host "$name found only in subfolder(s): $($found.FullName -join '; ')" }
    Write-Error "Self-contained runtime DLL missing next to exe: $name (framework-dependent build would need a runtime download at launch)"
    exit 1
  }
  Write-Host "Runtime DLL present: $name ($((Get-Item $top).Length) bytes)"
}
$runtimeDlls = Get-ChildItem $buildDirFull -File | Where-Object { $_.Name -like "Microsoft.*.dll" }
Write-Host "Microsoft.*.dll next to exe: $($runtimeDlls.Count)"
$runtimeDlls | ForEach-Object { Write-Host "  $($_.Name)" }

$fonts = Get-ChildItem $buildDirFull -Recurse -Filter "Samim*.ttf" -File
if ($fonts.Count -lt 3) { Write-Error "Samim fonts missing (found $($fonts.Count), need 3)"; exit 1 }
Write-Host "Samim fonts present: $($fonts.Count)"

if (-not (Test-Path (Join-Path $buildDirFull "Bundle\index.windows.bundle"))) {
  Write-Error "JS bundle missing: Bundle\index.windows.bundle"; exit 1
}
Write-Host "JS bundle present: Bundle\index.windows.bundle"

if (-not $Launch) { Write-Host "Contents verified (launch test skipped)."; exit 0 }

Write-Host "Launching exe for smoke test: $exe"
$proc = Start-Process -FilePath $exe -WorkingDirectory $buildDirFull -PassThru
try {
  $deadline = (Get-Date).AddSeconds(45)
  $title = ""
  while ((Get-Date) -lt $deadline) {
    Start-Sleep -Seconds 2
    $proc.Refresh()
    if ($proc.HasExited) {
      Write-Error "Exe exited during smoke test with code $($proc.ExitCode)"
      exit 1
    }
    if ($proc.MainWindowTitle) { $title = $proc.MainWindowTitle; break }
  }
  $proc.Refresh()
  if ($proc.HasExited) { Write-Error "Exe exited during smoke test with code $($proc.ExitCode)"; exit 1 }
  Write-Host "Exe alive after launch. PID=$($proc.Id) MainWindowTitle='$title' MainWindowHandle=$($proc.MainWindowHandle)"
  if (-not $title) { Write-Warning "No main window title captured within 45s (process is alive; runner desktop may not expose it)." }
  # Let the JS bundle load and first screen render before screenshot /
  # final alive check (a screenshot ~2s after launch is just a blank
  # window even for a healthy app).
  Start-Sleep -Seconds 20
  $proc.Refresh()
  if ($proc.HasExited) { Write-Error "Exe exited while rendering first screen with code $($proc.ExitCode)"; exit 1 }
  Write-Host "Exe still alive after 20s render wait. MainWindowTitle='$($proc.MainWindowTitle)'"

  if ($ScreenshotPath) {
    # Bring the app window to the foreground so the screenshot shows it,
    # not whatever the runner desktop had on top.
    try {
      Add-Type -TypeDefinition @"
using System;
using System.Runtime.InteropServices;
public static class Win32Foreground {
  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr hWnd);
  [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);
}
"@
      $proc.Refresh()
      if ($proc.MainWindowHandle -ne 0) {
        [Win32Foreground]::ShowWindow($proc.MainWindowHandle, 9) | Out-Null
        [Win32Foreground]::SetForegroundWindow($proc.MainWindowHandle) | Out-Null
        Start-Sleep -Seconds 3
      }
    } catch {
      Write-Warning "Foreground activation failed (continuing): $($_.Exception.Message)"
    }
    try {
      Add-Type -AssemblyName System.Drawing
      Add-Type -AssemblyName System.Windows.Forms
      $bounds = [System.Windows.Forms.Screen]::PrimaryScreen.Bounds
      $bmp = New-Object System.Drawing.Bitmap $bounds.Width, $bounds.Height
      $gfx = [System.Drawing.Graphics]::FromImage($bmp)
      $gfx.CopyFromScreen($bounds.Location, [System.Drawing.Point]::Empty, $bounds.Size)
      $bmp.Save($ScreenshotPath, [System.Drawing.Imaging.ImageFormat]::Png)
      Write-Host "Screenshot saved: $ScreenshotPath"
      # Non-blank proof (v2.1.0): the v2.0.0/v2.0.1 window launched but
      # rendered blank white (gesture-handler/safe-area have no Windows
      # native impl). Sample pixels; a healthy dark SOC UI is mostly
      # non-white. Fail loudly if the screen is still ~all white.
      $total = 0; $white = 0
      for ($y = 0; $y -lt $bmp.Height; $y += 4) {
        for ($x = 0; $x -lt $bmp.Width; $x += 4) {
          $px = $bmp.GetPixel($x, $y)
          $total++
          if ($px.R -gt 240 -and $px.G -gt 240 -and $px.B -gt 240) { $white++ }
        }
      }
      $whitePct = [math]::Round(100.0 * $white / $total, 1)
      Write-Host "Screenshot white-pixel share: $whitePct% ($white/$total sampled)"
      $gfx.Dispose(); $bmp.Dispose()
      if ($whitePct -gt 65) {
        Write-Error "Windows first screen appears BLANK (white-pixel share $whitePct% > 65%). JS tree is not rendering."
        exit 1
      }
      Write-Host "Non-blank first-screen check PASSED (white-pixel share $whitePct%)."
    } catch {
      if ($_.Exception.Message -like "*BLANK*") { throw }
      Write-Warning "Screenshot capture failed (non-fatal): $($_.Exception.Message)"
    }
  }
  # Give it a few more seconds to prove it does not crash on startup.
  Start-Sleep -Seconds 5
  $proc.Refresh()
  if ($proc.HasExited) { Write-Error "Exe exited shortly after launch with code $($proc.ExitCode)"; exit 1 }
  Write-Host "Launch smoke test PASSED (process stayed alive)."
} finally {
  if ($proc -and -not $proc.HasExited) {
    Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
    Write-Host "Smoke-test process stopped."
  }
}
