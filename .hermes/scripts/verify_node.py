import subprocess, os

# Try running node directly with full path candidates
candidates = [
    r"C:\Program Files\nodejs\node.exe",
    r"C:\Program Files (x86)\nodejs\node.exe",
]

# Also try where command
result = subprocess.run(["where", "node"], capture_output=True, text=True, shell=True)
print(f"where node: {result.stdout.strip()}")

for c in candidates:
    if os.path.exists(c):
        print(f"Found: {c}")
        r = subprocess.run([c, "--version"], capture_output=True, text=True)
        print(f"Version: {r.stdout.strip()}")
        break
else:
    # Try cmd /c with explicit path
    r2 = subprocess.run(["cmd", "/c", "C:\\Program Files\\nodejs\\node.exe", "--version"], capture_output=True, text=True)
    print(f"Direct path attempt: stdout='{r2.stdout.strip()}' stderr='{r2.stderr.strip()}' rc={r2.returncode}")
    
    # Last resort: check if node is in PATH by using shell=True
    r3 = subprocess.run("node --version", capture_output=True, text=True, shell=True)
    print(f"shell=True attempt: stdout='{r3.stdout.strip()}' stderr='{r3.stderr.strip()}' rc={r3.returncode}")
