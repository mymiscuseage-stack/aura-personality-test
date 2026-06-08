import subprocess, sys
subprocess.check_call([sys.executable, "-m", "pip", "install", "pdfkit"], capture_output=True)
print("pdfkit installed")
