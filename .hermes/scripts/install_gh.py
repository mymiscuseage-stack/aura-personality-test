import subprocess, sys
r = subprocess.run(
    [r"C:\Program Files\nodejs\npm.cmd", "install", "-g", "gh"],
    capture_output=True, text=True
)
print("STDOUT:", r.stdout[-500:] if r.stdout else "")
print("STDERR:", r.stderr[-500:] if r.stderr else "")
print("EXIT:", r.returncode)
