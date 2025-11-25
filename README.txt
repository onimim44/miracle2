MiniTube - Simple YouTube-style clone
Files:
- index.html : main page with search, dark mode, upload modal and video grid
- watch.html : watch page with player and up-next list
- upload.html : simple upload fallback page
- styles.css : styles
- app.js : application logic (localStorage + uploads + sample videos)

How to use:
1. Download and unzip.
2. Open index.html in your browser.
3. Use 'Upload' to add a local video file (the file will be available via an object URL in your browser only).
4. Click any video to open the watch page.
5. Dark mode toggle at top-right.

Notes:
- Uploaded videos are stored in localStorage state metadata and use object URLs; they only work in the browser that performed the upload and may be removed when you clear browser data or on page reload depending on browser behavior.
- Sample videos use public sample URLs; if you prefer to host your own MP4 files, edit app.js video's src fields.

