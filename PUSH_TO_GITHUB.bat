@echo off
title JINS SHINTO — Push to GitHub
color 0B
echo.
echo  ================================================
echo   JINS SHINTO Portfolio — GitHub Push
echo  ================================================
echo.

SET GIT="C:\Program Files\Git\bin\git.exe"

echo  [1/3] Checking repository status...
%GIT% -C "c:\portfolio" status --short
echo.

echo  [2/3] Staging any new changes...
%GIT% -C "c:\portfolio" add -A

echo  [3/3] Pushing to GitHub...
echo  (A browser sign-in window may open — log in with your GitHub account)
echo.
%GIT% -C "c:\portfolio" push -u origin main

echo.
IF %ERRORLEVEL% EQU 0 (
    color 0A
    echo  ================================================
    echo   SUCCESS! Portfolio pushed to GitHub!
    echo   https://github.com/jinsshinto28-collab/jinsshinto
    echo  ================================================
) ELSE (
    color 0C
    echo  ================================================
    echo   Push failed. Please sign in to GitHub when prompted.
    echo  ================================================
)
echo.
pause
