import subprocess, os

NODE = r"C:\Program Files\nodejs\node.exe"
PROJECT = r"C:\Users\PWTSI\FoxVault\Ai business\PERSONALITY TEST\you-are-codex-acting-as-a"

os.chdir(PROJECT)

# Run next build via npx (use shell=True on Windows to resolve .cmd properly)
result = subprocess.run(
    f'"{NODE}" "{os.path.dirname(NODE)}\\npx" next build',
    capture_output=True, text=True, timeout=300, shell=True,
    env={**os.environ, "PATH": os.path.dirname(NODE) + ";" + os.environ.get("PATH", "")}
)

print("=== STDOUT ===")
print(result.stdout[-3000:] if len(result.stdout) > 3000 else result.stdout)
print("\n=== STDERR ===")
print(result.stderr[-2000:] if len(result.stderr) > 2000 else result.stderr)
print(f"\n=== EXIT CODE: {result.returncode} ===")
