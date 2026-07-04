// Copy .env.example to .env, fill in values, then run:
//   python scripts/generate_config.py
//
// That creates js/config.js (gitignored) which firebase.js and search.js import.

export const EDAMAM_APP_ID = "your_edamam_app_id";
export const EDAMAM_APP_KEY = "your_edamam_app_key";

export const FIREBASE_CONFIG = {
  apiKey: "your_firebase_api_key",
  authDomain: "your_project.firebaseapp.com",
  projectId: "your_project_id",
  storageBucket: "your_project.appspot.com",
  messagingSenderId: "your_messaging_sender_id",
  appId: "your_firebase_app_id",
  measurementId: "your_measurement_id",
};
