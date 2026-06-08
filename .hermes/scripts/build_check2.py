import subprocess, os

PROJECT = r"C:\Users\PWTSI\FoxVault\Ai business\PERSONALITY TEST\you-are-codex-acting-as-a"
os.chdir(PROJECT)

env = os.environ.copy()
env["PATH"] = r"C:\Program Files\nodejs;" + env.get("PATH", "")

# Use shell=True to run npx properly on Windows
result = subprocess.run(
    "npx next build",
    capture_output=True, text=True, timeout=300,
    env=env, shell=True
)

print("EXIT:", result.returncode)
out = result.stdout[-3000:] if len(result.stdout) > 3000 else result.stdout
err = result.stderr[-2000:] if len(result.stderr) > 2000 else result.stderr
print("STDOUT:", out if out else "(empty)")
print("STDERR:", err if err else "(empty)")
