@echo off
echo === Checking Node.js ===
where node 2>nul
node -v 2>nul
npm -v 2>nul
echo === Checking if MSI exists ===
dir "C:\Users\PWTSI\node-lts.msi" 2>nul
echo === Done ===
