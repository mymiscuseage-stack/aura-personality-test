import subprocess, os, sys, time

msi = r"C:\Users\PWTSI\node-lts.msi"
print(f"Running msiexec via PowerShell as Admin...")
print(f"MSI: {msi}")
print(f"MSI exists: {os.path.exists(msi)}")
print(f"MSI size: {os.path.getsize(msi) / 1024 / 1024:.1f} MB")

# Use PowerShell Start-Process with -Verb RunAs to elevate
ps_cmd = f'Start-Process msiexec -ArgumentList "/i","{msi}","/qn","/norestart" -Verb RunAs -Wait'
print(f"\nRunning: powershell -Command {ps_cmd}")
print("Waiting for UAC prompt approval...\n")

proc = subprocess.run(
    ["powershell", "-Command", ps_cmd],
    capture_output=True, text=True, timeout=300
)

print(f"Exit code: {proc.returncode}")
print(f"Stdout: {proc.stdout[:1000]}")
print(f"Stderr: {proc.stderr[:1000]}")

# Verify
time.sleep(3)
result = subprocess.run(["cmd.exe", "/c", "node", "--version"], capture_output=True, text=True)
node_ver = result.stdout.strip()
print(f"\nNode version: {node_ver}")

if node_ver:
    result2 = subprocess.run(["cmd.exe", "/c", "npm", "--version"], capture_output=True, text=True)
    print(f"npm version: {result2.stdout.strip()}")
    print("\nSUCCESS: Node.js installed!")
else:
    print("\nFAILED: Node.js not found after install")
