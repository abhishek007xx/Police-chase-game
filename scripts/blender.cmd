@echo off
setlocal
rem Keep batch job preferences and caches separate from the interactive profile.
if not defined BLENDER_USER_RESOURCES set "BLENDER_USER_RESOURCES=%~dp0..\local-blender"
rem Set BLENDER_EXE to an absolute executable path to override the local default.
if defined BLENDER_EXE goto run
set "BLENDER_EXE=%ProgramFiles%\Blender Foundation\Blender 5.3\blender.exe"
if exist "%BLENDER_EXE%" goto run
for %%B in (blender.exe) do set "BLENDER_EXE=%%~$PATH:B"
:run
if not exist "%BLENDER_EXE%" (
  echo Blender was not found. Set BLENDER_EXE to the full path to blender.exe. 1>&2
  exit /b 1
)
"%BLENDER_EXE%" %*
exit /b %errorlevel%
