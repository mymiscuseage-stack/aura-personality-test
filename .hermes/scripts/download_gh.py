import urllib.request, zipfile, os, shutil, tempfile

url = "https://github.com/cli/cli/releases/download/v2.74.2/gh_2.74.2_windows_amd64.zip"
tmp = tempfile.mktemp(suffix=".zip")
print(f"Downloading {url}...")
urllib.request.urlretrieve(url, tmp)
print("Downloaded. Extracting...")

extract_dir = tempfile.mkdtemp()
with zipfile.ZipFile(tmp, "r") as z:
    z.extractall(extract_dir)

# Find gh.exe and copy to a path location
for root, dirs, files in os.walk(extract_dir):
    for f in files:
        if f == "gh.exe":
            src = os.path.join(root, f)
            # Copy to a location in PATH
            dest = os.path.join(os.environ.get("LOCALAPPDATA", ""), "GitHub CLI", "gh.exe")
            os.makedirs(os.path.dirname(dest), exist_ok=True)
            shutil.copy2(src, dest)
            print(f"Installed to {dest}")
            break

os.unlink(tmp)
shutil.rmtree(extract_dir)
print("Done!")
