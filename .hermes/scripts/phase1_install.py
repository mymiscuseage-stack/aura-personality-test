import subprocess, os

NODE = r"C:\Program Files\nodejs\node.exe"
NPM = r"C:\Program Files\nodejs\npm.cmd"
PROJECT = r"C:\Users\PWTSI\FoxVault\Ai business\PERSONALITY TEST\you-are-codex-acting-as-a"

# Verify node
r = subprocess.run([NODE, "--version"], capture_output=True, text=True)
print(f"Node: {r.stdout.strip()}")

# Verify npm
r2 = subprocess.run([NPM, "--version"], capture_output=True, text=True)
print(f"npm: {r2.stdout.strip()}")

# Install dependencies
print("\n=== Installing dependencies ===")
r3 = subprocess.run([NPM, "install"], cwd=PROJECT, capture_output=True, text=True)
print(f"npm install exit: {r3.returncode}")
print(f"stdout: {r3.stdout[-500:]}")
if r3.returncode != 0:
    print(f"stderr: {r3.stderr[-1000:]}")
