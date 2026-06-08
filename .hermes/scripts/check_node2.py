import subprocess, os, sys

# Check if node exists
result = subprocess.run(["cmd.exe", "/c", "node", "--version"], capture_output=True, text=True)
print(f"node version: {result.stdout.strip()}")
print(f"node stderr: {result.stderr.strip()}")
print(f"node exit: {result.returncode}")

# Check npm
result2 = subprocess.run(["cmd.exe", "/c", "npm", "--version"], capture_output=True, text=True)
print(f"npm version: {result2.stdout.strip()}")

# Check if MSI exists
msi = r"C:\Users\PWTSI\node-lts.msi"
print(f"MSI exists: {os.path.exists(msi)}")
if os.path.exists(msi):
    print(f"MSI size: {os.path.getsize(msi)} bytes")

# Check PATH
result3 = subprocess.run(["cmd.exe", "/c", "echo %PATH%"], capture_output=True, text=True)
print(f"PATH: {result3.stdout.strip()[:500]}")
