// Firebase JS SDK 10.12.2 from Google's CDN (same version as the derby site).
// Connects the page to Firebase: Google sign-in, one Firestore document per user,
// and (optional) photos in Cloud Storage. If the config is not filled in, the page
// keeps working and saves on this device only.
import { firebaseConfig, photosEnabled } from './firebase-config.js';

async function start() {
  if (!firebaseConfig || !firebaseConfig.apiKey || firebaseConfig.apiKey.indexOf('PASTE') === 0) return null;
  const [A, AU, FS, ST] = await Promise.all([
    import('https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js'),
    import('https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js'),
    import('https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js'),
    import('https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js')
  ]);
  const F = Object.assign({}, A, AU, FS, ST);
  const app = F.initializeApp(firebaseConfig);
  const auth = F.getAuth(app);
  let db;
  try {
    db = F.initializeFirestore(app, { localCache: F.persistentLocalCache({ tabManager: F.persistentMultipleTabManager() }) });
  } catch (e) {
    db = F.initializeFirestore(app, {});
  }
  const storage = photosEnabled ? F.getStorage(app) : null;
  let user = null, unsub = null;
  // One shared garden for everyone listed in firestore.rules (family).
  const docRef = () => F.doc(db, 'gardens', 'main');

  return {
    photos: !!storage,
    onUser(cb) { F.onAuthStateChanged(auth, u => { if (unsub) { unsub(); unsub = null; } user = u; cb(u ? { email: u.email || '' } : null); }); },
    // Live sync: calls cb(data) when another device saves. Skips this device's own pending writes.
    watch(cb) { if (!user) return; if (unsub) unsub(); unsub = F.onSnapshot(docRef(), s => { if (s.metadata.hasPendingWrites) return; cb(s.exists() ? s.data() : null); }, () => {}); },
    async signIn() {
      const p = new F.GoogleAuthProvider();
      try { await F.signInWithPopup(auth, p); }
      catch (e) {
        if (e && (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-environment')) await F.signInWithRedirect(auth, p);
        else throw e;
      }
    },
    signOut() { return F.signOut(auth); },
    // Returns {ok:true,data} or {ok:false}. ok:false means "could not read", so the page
    // must not overwrite the saved copy with what is on screen.
    async load() {
      try { const s = await F.getDoc(docRef()); return { ok: true, data: s.exists() ? s.data() : null }; }
      catch (e) { return { ok: false }; }
    },
    save(v) { return F.setDoc(docRef(), v); },
    async upload(blob) {
      const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      const r = F.ref(storage, 'gardens/main/photos/' + id + '.jpg');
      await F.uploadBytes(r, blob, { contentType: blob.type || 'image/jpeg' });
      return { id: await F.getDownloadURL(r) };
    },
    del(url) { return F.deleteObject(F.ref(storage, url)); }
  };
}

start().then(api => window.__fbResolve(api), () => window.__fbResolve(null));
