import subprocess, os

PROJECT = r"C:\Users\PWTSI\FoxVault\Ai business\PERSONALITY TEST\you-are-codex-acting-as-a"
NPX = r"C:\Program Files\nodejs\npx.cmd"

# First ensure jose is installed
print("=== Installing jose ===")
r0 = subprocess.run(
    [r"C:\Program Files\nodejs\npm.cmd", "install", "jose"],
    cwd=PROJECT, capture_output=True, text=True, timeout=60
)
print(f"jose install exit: {r0.returncode}")

print("\n=== Build Check ===")
r = subprocess.run(
    [NPX, "next", "build"],
    cwd=PROJECT, capture_output=True, text=True, timeout=300
)
print(f"Exit: {r.returncode}")
if r.returncode != 0:
    print(f"STDERR:\n{r.stderr[-3000:]}")
else:
    print(f"STDOUT:\n{r.stdout[-1000:]}")
    print("\n=== BUILD SUCCESS ===")
