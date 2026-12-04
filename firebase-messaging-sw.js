// firebase-messaging-sw.js
// এই ফাইলটি আপনার সাইটের ROOT ফোল্ডারে রাখুন (যেমন: yoursite.com/firebase-messaging-sw.js)

importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyD5e2FUqJH-W0SDXut0TT5Pm8O5I4Xsd2c",
  authDomain: "ludo-cash-arena-a8615.firebaseapp.com",
  projectId: "ludo-cash-arena-a8615",
  storageBucket: "ludo-cash-arena-a8615.firebasestorage.app",
  messagingSenderId: "751170927795",
  appId: "1:751170927795:web:4b9d551fd7de31768604c6"
});

const messaging = firebase.messaging();

// অ্যাপ বন্ধ বা ব্যাকগ্রাউন্ডে থাকলে নোটিফিকেশন দেখাবে
messaging.onBackgroundMessage((payload) => {
  const title = (payload.notification && payload.notification.title) || (payload.data && payload.data.title) || "Ludo Cash Arena";
  const body = (payload.notification && payload.notification.body) || (payload.data && payload.data.body) || "";

  self.registration.showNotification(title, {
    body: body,
    icon: "/icon.png",
    badge: "/icon.png",
    data: payload.data || {}
  });
});

// নোটিফিকেশনে ট্যাপ করলে অ্যাপ খুলবে
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const client of list) {
        if ("focus" in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow("/");
    })
  );
});
