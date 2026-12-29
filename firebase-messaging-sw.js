importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

const firebaseConfig = {
  apiKey: "AIzaSyCgR6d6udlPH4dAzI6ZD36zuGSlnHsWaJ0",
  authDomain: "teamcrazy.firebaseapp.com",
  projectId: "teamcrazy",
  storageBucket: "teamcrazy.firebasestorage.app",
  messagingSenderId: "221281266159",
  appId: "1:221281266159:web:d8450b25421347fb72ae1a"
};
firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "TeamCrazy";
  const options = {
    body: payload.notification?.body || "New activity on TeamCrazy",
    icon: "/icon-192.png",
    data: { url: payload.data?.url || "/" }
  };
  self.registration.showNotification(title, options);
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = event.notification.data?.url || "/";
  event.waitUntil(clients.openWindow(url));
});
