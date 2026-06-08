import urllib.request, os, sys

url = "https://nodejs.org/dist/v22.14.0/node-v22.14.0-x64.msi"
out = r"C:\Users\PWTSI\node-lts.msi"

print(f"Downloading Node.js LTS from {url}...")
print(f"Output: {out}")

def progress(block_num, block_size, total_size):
    downloaded = block_num * block_size
    pct = min(100, downloaded * 100 // total_size) if total_size else 0
    mb = downloaded / (1024 * 1024)
    total_mb = total_size / (1024 * 1024) if total_size else 0
    sys.stdout.write(f"\r  {pct}% — {mb:.1f}/{total_mb:.1f} MB")
    sys.stdout.flush()

urllib.request.urlretrieve(url, out, progress)
size = os.path.getsize(out)
print(f"\nDone! {size:,} bytes ({size/(1024*1024):.1f} MB)")
