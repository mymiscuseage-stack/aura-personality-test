import subprocess, os, sys

PROJECT = r"C:\Users\PWTSI\FoxVault\Ai business\PERSONALITY TEST\you-are-codex-acting-as-a"
os.chdir(PROJECT)

env = os.environ.copy()
env["PATH"] = r"C:\Program Files\nodejs;" + env.get("PATH", "")

result = subprocess.run(
    [r"C:\Program Files\nodejs\npm.cmd", "install", "jose"],
    capture_output=True, text=True, env=env, timeout=120
)
print("EXIT:", result.returncode)
print("STDOUT:", result.stdout[-500:] if result.stdout else "")
print("STDERR:", result.stderr[-500:] if result.stderr else "")
