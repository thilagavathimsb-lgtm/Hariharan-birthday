# Hariharan Birthday Surprise 🎂

A small Flask birthday website with Hariharan's photo, a revealable message, and confetti.

## Run on your computer
1. Install Python 3.10+.
2. Open a terminal inside this folder.
3. Create and activate a virtual environment (optional but recommended):
   - Windows: `py -m venv venv` then `venv\\Scripts\\activate`
   - Ubuntu/macOS: `python3 -m venv venv` then `source venv/bin/activate`
4. Install packages: `pip install -r requirements.txt`
5. Start: `python app.py`
6. Open `http://127.0.0.1:5000`

## Publish a shareable link (Render)
1. Create a GitHub account and a new public repository.
2. Upload all files and folders from this project to that repository.
3. Sign in to Render and choose **New + → Web Service**.
4. Connect the GitHub repository.
5. Use these settings:
   - Build command: `pip install -r requirements.txt`
   - Start command: `gunicorn app:app`
   - Instance type: Free (if available for your account/region)
6. Deploy. Render will provide a public `https://...onrender.com` URL.
7. Open the URL once to test it, then share it with Hariharan.

Free hosting availability and sleep/usage limits can change. The first visit after inactivity may take a little time.

## Personalize the message
Edit the text in `templates/index.html`. Replace “From your friend” with your name or preferred sign-off.
