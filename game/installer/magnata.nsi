Unicode true
!ifndef VERSION
  !define VERSION "1.1.1"
!endif
SetCompressor /SOLID lzma
!include "MUI2.nsh"
Name "Magnata"
OutFile "..\release\Magnata-Setup-${VERSION}.exe"
InstallDir "$LOCALAPPDATA\Programs\Magnata"
InstallDirRegKey HKCU "Software\Magnata" "InstallDir"
RequestExecutionLevel user
BrandingText "Magnata ${VERSION}"
!define MUI_ICON "..\build\icon.ico"
!define MUI_UNICON "..\build\icon.ico"
!define MUI_ABORTWARNING
!define MUI_WELCOMEPAGE_TITLE "Bem-vindo ao Magnata"
!define MUI_WELCOMEPAGE_TEXT "Construa um império do entretenimento: cinema, TV e streaming de 1950 a 2026.$\r$\n$\r$\nClique em Avançar para continuar."
!define MUI_FINISHPAGE_RUN "$INSTDIR\Magnata.exe"
!define MUI_FINISHPAGE_RUN_TEXT "Jogar Magnata agora"
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "PortugueseBR"
VIProductVersion "${VERSION}.0"
VIAddVersionKey /LANG=${LANG_PORTUGUESEBR} "ProductName" "Magnata"
VIAddVersionKey /LANG=${LANG_PORTUGUESEBR} "FileDescription" "Instalador do Magnata"
VIAddVersionKey /LANG=${LANG_PORTUGUESEBR} "FileVersion" "${VERSION}"
VIAddVersionKey /LANG=${LANG_PORTUGUESEBR} "ProductVersion" "${VERSION}"
VIAddVersionKey /LANG=${LANG_PORTUGUESEBR} "LegalCopyright" "Uso pessoal"

Section "Magnata" SecMain
  SetOutPath "$INSTDIR"
  nsExec::Exec 'taskkill /F /IM Magnata.exe'
  File /r "..\release\win-unpacked\*.*"
  WriteUninstaller "$INSTDIR\Desinstalar Magnata.exe"
  CreateShortCut "$DESKTOP\Magnata.lnk" "$INSTDIR\Magnata.exe" "" "$INSTDIR\Magnata.exe" 0
  CreateDirectory "$SMPROGRAMS\Magnata"
  CreateShortCut "$SMPROGRAMS\Magnata\Magnata.lnk" "$INSTDIR\Magnata.exe" "" "$INSTDIR\Magnata.exe" 0
  CreateShortCut "$SMPROGRAMS\Magnata\Desinstalar Magnata.lnk" "$INSTDIR\Desinstalar Magnata.exe"
  WriteRegStr HKCU "Software\Magnata" "InstallDir" "$INSTDIR"
  !define UK "Software\Microsoft\Windows\CurrentVersion\Uninstall\Magnata"
  WriteRegStr HKCU "${UK}" "DisplayName" "Magnata"
  WriteRegStr HKCU "${UK}" "DisplayIcon" "$INSTDIR\Magnata.exe"
  WriteRegStr HKCU "${UK}" "DisplayVersion" "${VERSION}"
  WriteRegStr HKCU "${UK}" "Publisher" "Magnata"
  WriteRegStr HKCU "${UK}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "${UK}" "UninstallString" '"$INSTDIR\Desinstalar Magnata.exe"'
  WriteRegDWORD HKCU "${UK}" "NoModify" 1
  WriteRegDWORD HKCU "${UK}" "NoRepair" 1
SectionEnd

Section "Uninstall"
  nsExec::Exec 'taskkill /F /IM Magnata.exe'
  Delete "$DESKTOP\Magnata.lnk"
  RMDir /r "$SMPROGRAMS\Magnata"
  RMDir /r "$INSTDIR"
  DeleteRegKey HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\Magnata"
  DeleteRegKey HKCU "Software\Magnata"
SectionEnd
