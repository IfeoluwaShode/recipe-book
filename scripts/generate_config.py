"""Read .env and generate js/config.js for the frontend."""

from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ENV_FILE = ROOT / ".env"
OUTPUT = ROOT / "js" / "config.js"

REQUIRED_KEYS = [
    "EDAMAM_APP_ID",
    "EDAMAM_APP_KEY",
    "FIREBASE_API_KEY",
    "FIREBASE_AUTH_DOMAIN",
    "FIREBASE_PROJECT_ID",
    "FIREBASE_STORAGE_BUCKET",
    "FIREBASE_MESSAGING_SENDER_ID",
    "FIREBASE_APP_ID",
    "FIREBASE_MEASUREMENT_ID",
]


def load_env(path: Path) -> dict[str, str]:
    if not path.exists():
        raise FileNotFoundError(
            f"Missing {path.name}. Copy .env.example to .env and fill in your credentials."
        )

    env: dict[str, str] = {}
    for line in path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        env[key.strip()] = value.strip().strip('"').strip("'")
    return env


def js_string(value: str) -> str:
    return value.replace("\\", "\\\\").replace('"', '\\"')


def main() -> None:
    env = load_env(ENV_FILE)
    missing = [key for key in REQUIRED_KEYS if not env.get(key)]
    if missing:
        raise SystemExit(f"Missing required keys in .env: {', '.join(missing)}")

    content = f"""// Auto-generated from .env — do not edit manually.
// Run: python scripts/generate_config.py

export const EDAMAM_APP_ID = "{js_string(env['EDAMAM_APP_ID'])}";
export const EDAMAM_APP_KEY = "{js_string(env['EDAMAM_APP_KEY'])}";

export const FIREBASE_CONFIG = {{
  apiKey: "{js_string(env['FIREBASE_API_KEY'])}",
  authDomain: "{js_string(env['FIREBASE_AUTH_DOMAIN'])}",
  projectId: "{js_string(env['FIREBASE_PROJECT_ID'])}",
  storageBucket: "{js_string(env['FIREBASE_STORAGE_BUCKET'])}",
  messagingSenderId: "{js_string(env['FIREBASE_MESSAGING_SENDER_ID'])}",
  appId: "{js_string(env['FIREBASE_APP_ID'])}",
  measurementId: "{js_string(env['FIREBASE_MEASUREMENT_ID'])}",
}};
"""

    OUTPUT.write_text(content, encoding="utf-8")
    print(f"Generated {OUTPUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
