// Firebase project: Garden Notes (garden-notes-68e43), web app "Garden Notes web".
// These values are not secrets: they identify your project. Access is controlled by
// firestore.rules and storage.rules.
export const firebaseConfig = {
  apiKey: "AIzaSyBbc9N3YT749DBbWoNIV5CPlpfsC5VfaME",
  authDomain: "garden-notes-68e43.firebaseapp.com",
  projectId: "garden-notes-68e43",
  storageBucket: "garden-notes-68e43.firebasestorage.app",
  messagingSenderId: "53079657875",
  appId: "1:53079657875:web:a09144696755a2ea036c66"
};

// Photos need Cloud Storage, which needs the Blaze (pay-as-you-go) plan.
// Leave this false until Storage is set up, then change it to true.
export const photosEnabled = false;
