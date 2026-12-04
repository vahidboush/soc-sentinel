; SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
; Inno Setup installer script for the Windows build of SOC Sentinel.
; Built on the GitHub Actions windows-latest runner by
; .github/workflows/release.yml, which passes:
;   /DAppVersion="2.0.0"  (from the release tag, without the leading v)
;   /DBuildDir="<absolute path to the react-native-windows Release folder>"
;   /DOutDir="<absolute path to the folder for the setup .exe>"
;   /DAppExe="ComSocsentinelSocsentinel.exe"  (react-native-windows output)
; The installer is a SINGLE .exe the user downloads and double-clicks.
; The portable version is a zip of the same Release folder (see docs/WINDOWS.md).
#ifndef AppVersion
  #define AppVersion "2.0.0"
#endif
#ifndef BuildDir
  #define BuildDir "app\\windows\\ComSocsentinelSocsentinel\\x64\\Release\\ComSocsentinelSocsentinel"
#endif
#ifndef OutDir
  #define OutDir "installer-output"
#endif
#ifndef AppExe
  #define AppExe "ComSocsentinelSocsentinel.exe"
#endif
#define AppName "SOC Sentinel by VahidBoush"

[Setup]
AppId={{7C3A9F2E-4B1D-4E8A-9F6C-2D5A8B3E1F04}
AppName={#AppName}
AppVersion={#AppVersion}
AppPublisher=VahidBoush
AppPublisherURL=https://github.com/vahidboush/soc-sentinel
AppSupportURL=https://github.com/vahidboush/soc-sentinel
AppUpdatesURL=https://github.com/vahidboush/soc-sentinel/releases
DefaultDirName={autopf}\SOC Sentinel
DefaultGroupName=SOC Sentinel
OutputDir={#OutDir}
OutputBaseFilename=soc-sentinel-windows-v{#AppVersion}-setup
UninstallDisplayIcon={app}\{#AppExe}
Compression=lzma
SolidCompression=yes
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
PrivilegesRequired=admin
WizardStyle=modern
DisableProgramGroupPage=yes

[Languages]
Name: "english"; MessagesFile: "compiler:Default.isl"

[Tasks]
Name: "desktopicon"; Description: "{cm:CreateDesktopIcon}"; GroupDescription: "{cm:AdditionalIcons}"; Flags: unchecked

[Files]
Source: "{#BuildDir}\*"; DestDir: "{app}"; Flags: ignoreversion recursesubdirs createallsubdirs

[Icons]
Name: "{group}\SOC Sentinel"; Filename: "{app}\{#AppExe}"
Name: "{autodesktop}\SOC Sentinel"; Filename: "{app}\{#AppExe}"; Tasks: desktopicon

[Run]
Filename: "{app}\{#AppExe}"; Description: "{cm:LaunchProgram,SOC Sentinel}"; Flags: nowait postinstall skipifsilent
