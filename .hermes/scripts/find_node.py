import os, subprocess

# Search for node.exe
search_paths = [
    r"C:\Program Files\nodejs",
    r"C:\Program Files (x86)\nodejs",
    r"C:\Users\PWTSI\nodejs",
    r"C:\Users\PWTSI\AppData\Local\Programs\nodejs",
    r"C:\Users\PWTSI\AppData\Roaming\npm",
]

found = []
for base in search_paths:
    if os.path.exists(base):
        for root, dirs, files in os.walk(base):
            if "node.exe" in files:
                found.append(os.path.join(root, "node.exe"))
            if len(found) > 3:
                break

if found:
    print("Found node.exe at:")
    for f in found:
        print(f"  {f}")
        # Test it
        result = subprocess.run([f, "--version"], capture_output=True, text=True)
        print(f"  Version: {result.stdout.strip()}")
else:
    print("node.exe NOT FOUND in common paths")
    # Try registry
    try:
        import winreg
        key = winreg.OpenKey(winreg.HKEY_LOCAL_MACHINE, r"SOFTWARE\Node.js")
        install_path, _ = winreg.QueryValueEx(key, "InstallPath")
        print(f"Registry shows install path: {install_path}")
        node_exe = os.path.join(install_path, "node.exe")
        if os.path.exists(node_exe):
            print(f"node.exe exists at: {node_exe}")
            result = subprocess.run([node_exe, "--version"], capture_output=True, text=True)
            print(f"Version: {result.stdout.strip()}")
    except Exception as e:
        print(f"Registry check failed: {e}")
