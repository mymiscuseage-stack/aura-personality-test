import subprocess, os

PROJECT = r"C:\Users\PWTSI\FoxVault\Ai business\PERSONALITY TEST\you-are-codex-acting-as-a"
os.chdir(PROJECT)

env = os.environ.copy()
env["PATH"] = r"C:\Program Files\nodejs;" + env.get("PATH", "")

result = subprocess.run(
    "npm install --save-dev @types/bcryptjs",
    capture_output=True, text=True, timeout=120,
    env=env, shell=True
)

print("EXIT:", result.returncode)
print("STDOUT:", result.stdout[-1000:] if result.stdout else "(empty)")
print("STDERR:", result.stderr[-500:] if result.stderr else "(empty)")
