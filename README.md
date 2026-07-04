# RecipeBook

An ad-free recipe discovery platform with search, favorites, and user uploads.

## Project structure

```
RecipeBook/
├── index.html          # Home page (recipe search)
├── css/
│   └── style.css       # Global styles
├── js/
│   ├── config.js       # Generated from .env (gitignored)
│   ├── config.example.js
│   ├── firebase.js     # Firebase auth
│   ├── nav.js          # Mobile navigation
│   └── search.js       # Recipe search & likes
├── scripts/
│   └── generate_config.py
├── .env                # Secrets (gitignored)
├── .env.example        # Environment template
├── .gitignore
├── pages/
│   ├── login.html      # User login
│   ├── signup.html     # User registration
│   ├── liked.html      # Saved recipes
│   └── upload.html     # Upload a recipe
├── assets/             # Images and static media
│   ├── RecipeBook-logos_transparent.png
│   ├── image1.jpg, image2.jpg, image3.jpg
│   └── Back_Arrow.svg.png
└── backend/
    ├── app.py          # Flask server (optional)
    └── models.py       # Database models
```

## Setup

1. Copy the environment template and add your credentials:

```bash
cp .env.example .env
```

2. Generate the frontend config (browsers can't read `.env` directly):

```bash
python scripts/generate_config.py
```

Re-run this whenever you change `.env`. It creates `js/config.js` (gitignored).

## Running locally

**Static site** — serve the project root with any HTTP server:

```bash
python scripts/generate_config.py
python -m http.server 8080
```

Then open `http://localhost:8080`.

**Flask backend** (optional):

```bash
cd backend
pip install -r requirements.txt
python app.py
```

## Environment variables

| Variable | Used by |
|---|---|
| `EDAMAM_APP_ID`, `EDAMAM_APP_KEY` | Recipe search (`js/search.js`) |
| `FIREBASE_*` | Auth (`js/firebase.js`) |
| `FLASK_SECRET_KEY` | Flask sessions (`backend/app.py`) |

`.env` is gitignored. Commit `.env.example` as the template for other developers.

## Features

- Recipe search via the Edamam API
- Save liked recipes (stored in browser localStorage)
- Firebase email & Google authentication
- Upload recipe form (client-side demo; Flask backend available for persistence)

## Picture
<img width="1202" height="630" alt="recipe" src="https://github.com/user-attachments/assets/14f0e122-71d1-44b6-987f-c7538dc6743e" />

