// TeamCrazy Push - For ANY notification - comment, message, like, follow, cashout, new post
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getMessaging, getToken, onMessage } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging.js";

const firebaseConfig = {
  apiKey: "AIzaSyCgR6d6udlPH4dAzI6ZD36zuGSlnHsWaJ0",
  authDomain: "teamcrazy.firebaseapp.com",
  projectId: "teamcrazy",
  storageBucket: "teamcrazy.firebasestorage.app",
  messagingSenderId: "221281266159",
  appId: "1:221281266159:web:d8450b25421347fb72ae1a"
};

const VAPID_KEY = "BCGyoS2jgG4Tdj3X7OhbR04N8AC4EU_zrbUGfjly7_jQA9mi2TMSz97PzSe3EqevQaRl8TR_HnknIc0zsQyqdb0";

const app = initializeApp(firebaseConfig);
const messaging = getMessaging(app);

async function setupPush() {
  try {
    const perm = await Notification.requestPermission();
    if (perm !== 'granted') return;
    const token = await getToken(messaging, { vapidKey: VAPID_KEY });
    if (token) {
      localStorage.setItem('tc_push_token', token);
      console.log("Push ready");
    }
  } catch(e) { console.log("Push setup:", e); }
}
setupPush();

onMessage(messaging, (payload) => {
  alert((payload.notification?.title || "TeamCrazy") + "\n" + (payload.notification?.body || "New activity"));
});
