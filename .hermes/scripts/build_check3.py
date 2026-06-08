import subprocess

PROJECT = r"C:\Users\PWTSI\FoxVault\Ai business\PERSONALITY TEST\you-are-codex-acting-as-a"
NPX = r"C:\Program Files\nodejs\npx.cmd"

print("=== Build Check ===")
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
