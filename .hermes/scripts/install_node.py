import subprocess, os, sys, time

msi = r"C:\Users\PWTSI\node-lts.msi"
print(f"Installing Node.js from {msi}...")
print("This may take 1-2 minutes...")

# Run msiexec silently
proc = subprocess.Popen(
    ["msiexec", "/i", msi, "/qn", "/norestart"],
    stdout=subprocess.PIPE,
    stderr=subprocess.PIPE
)

# Wait for completion
stdout, stderr = proc.communicate(timeout=180)
print(f"Exit code: {proc.returncode}")

# Verify installation
time.sleep(2)
result = subprocess.run(["cmd.exe", "/c", "node", "--version"], capture_output=True, text=True)
print(f"node version: {result.stdout.strip()}")

result2 = subprocess.run(["cmd.exe", "/c", "npm", "--version"], capture_output=True, text=True)
print(f"npm version: {result2.stdout.strip()}")

if result.returncode == 0:
    print("SUCCESS: Node.js installed!")
else:
    print("FAILED: Node.js not found after install")
