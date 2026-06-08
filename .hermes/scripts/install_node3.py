import subprocess, os, sys, zipfile, urllib.request

# Try winget first (user-level install)
print("Trying winget install...")
proc = subprocess.run(
    ["winget", "install", "OpenJS.NodeJS.LTS", 
     "--accept-package-agreements", "--accept-source-agreements",
     "--location", r"C:\Users\PWTSI\nodejs"],
    capture_output=True, text=True, timeout=180
)
print(f"winget exit: {proc.returncode}")
print(f"winget stdout: {proc.stdout[:500]}")
print(f"winget stderr: {proc.stderr[:500]}")

# Check if node exists now
result = subprocess.run(["cmd.exe", "/c", "node", "--version"], capture_output=True, text=True)
print(f"node version: {result.stdout.strip()}")

# If still not found, try adding to PATH manually
node_paths = [
    r"C:\Program Files\nodejs",
    r"C:\Users\PWTSI\nodejs",
    r"C:\Users\PWTSI\AppData\Local\Programs\nodejs",
]
for p in node_paths:
    node_exe = os.path.join(p, "node.exe")
    if os.path.exists(node_exe):
        print(f"Found node at: {node_exe}")
        # Add to current session PATH
        os.environ["PATH"] = p + ";" + os.environ.get("PATH", "")
        result = subprocess.run(["node", "--version"], capture_output=True, text=True)
        print(f"node version after PATH add: {result.stdout.strip()}")
        break
