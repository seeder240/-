# Firebase setup

1. Create a Firebase project at https://console.firebase.google.com/.
2. Register a Web app and copy its config values into Vercel Environment Variables:
   - VITE_FIREBASE_API_KEY
   - VITE_FIREBASE_AUTH_DOMAIN
   - VITE_FIREBASE_PROJECT_ID
   - VITE_FIREBASE_STORAGE_BUCKET
   - VITE_FIREBASE_MESSAGING_SENDER_ID
   - VITE_FIREBASE_APP_ID
3. In Authentication -> Sign-in method, enable Google. To enable GitHub, create a GitHub OAuth App and paste its Client ID and Client Secret into Firebase's GitHub provider settings. Add the Firebase callback URL shown by Firebase to the GitHub OAuth App.
4. Create a Firestore database and publish the rules from firestore.rules.
5. Add your production domain and localhost to Authentication -> Settings -> Authorized domains.
6. Redeploy the Vercel project after adding environment variables.

Favorites are stored at users/{uid}/favorites/{petId}; users can only read and change their own documents.

The Open Graph image is public/og-cover.svg (1200x630). After your final Vercel domain is known, set og:image and twitter:image in index.html to its absolute URL so social crawlers can reliably load the preview.
