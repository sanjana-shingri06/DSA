# DSA Visualizer

Static web project for visualizing algorithms (bubble sort, selection sort, binary search).

## Local run

1. Open PowerShell in project root (`c:\Users\sanja\Desktop\JAVA\dsa_visualiser`).
2. Run `python -m http.server 8000` (Python 3 installed).
3. Open browser: `http://localhost:8000`.

## GitHub Pages deploy

1. Create a GitHub repo and push all files.
2. In repo Settings > Pages: source `main` branch, folder `/ (root)`.
3. Visit provided URL (e.g., `https://<username>.github.io/<repo>`).

## Netlify deploy

1. Create Netlify account (`https://app.netlify.com`).
2. New site from Git > select GitHub repo.
3. Build settings: no build command, publish directory `.`.

## Useful note

- `binarySearch` expects the array sorted. Use `generateArray` + sort button first for accurate results.
