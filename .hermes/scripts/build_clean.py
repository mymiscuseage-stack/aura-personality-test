import subprocess, os, shutil

PROJECT = r"C:\Users\PWTSI\FoxVault\Ai business\PERSONALITY TEST\you-are-codex-acting-as-a"
os.chdir(PROJECT)

env = os.environ.copy()
env["PATH"] = r"C:\Program Files\nodejs;" + env.get("PATH", "")

# Delete .next cache
next_dir = os.path.join(PROJECT, ".next")
if os.path.exists(next_dir):
    shutil.rmtree(next_dir, ignore_errors=True)
    print("Deleted .next cache")

# Run build
node_exe = r"C:\Program Files\nodejs\node.exe"
npx_cmd = r"C:\Program Files\nodejs\npx.cmd"

result = subprocess.run(
    [npx_cmd, "next", "build"],
    capture_output=True, text=True, env=env, timeout=300
)
print("EXIT:", result.returncode)
print("STDOUT:", result.stdout[-2000:] if result.stdout else "")
print("STDERR:", result.stderr[-1000:] if result.stderr else "")
