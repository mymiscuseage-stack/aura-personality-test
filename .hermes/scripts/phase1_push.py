import subprocess, os, sys

NODE = r"C:\Program Files\nodejs\node.exe"
NPM = r"C:\Program Files\nodejs\npm.cmd"
PROJECT = r"C:\Users\PWTSI\FoxVault\Ai business\PERSONALITY TEST\you-are-codex-acting-as-a"

# Step 1: Generate Prisma client
print("=== Step 1: Generate Prisma Client ===")
r = subprocess.run(
    [NODE, os.path.join(os.path.dirname(NPM), "npx"), "prisma", "generate"],
    cwd=PROJECT, capture_output=True, text=True, timeout=120
)
print(f"Exit: {r.returncode}")
print(f"Stdout: {r.stdout[-1000:]}")
if r.returncode != 0:
    print(f"Stderr: {r.stderr[-1000:]}")
    sys.exit(1)

# Step 2: Push schema to Supabase
print("\n=== Step 2: Push Schema to Supabase ===")
r2 = subprocess.run(
    [NODE, os.path.join(os.path.dirname(NPM), "npx"), "prisma", "db", "push"],
    cwd=PROJECT, capture_output=True, text=True, timeout=120
)
print(f"Exit: {r2.returncode}")
print(f"Stdout: {r2.stdout[-1000:]}")
if r2.returncode != 0:
    print(f"Stderr: {r2.stderr[-1000:]}")
    sys.exit(1)

print("\n=== Phase 1 COMPLETE ===")
