// public/firebase-messaging-sw.js
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js');

// Инициализируйте Firebase внутри Service Worker.
// Возьмите эти данные из Настроек проекта в консоли Firebase
firebase.initializeApp({
  apiKey: "AIzaSyC3duLV5WXUcajyDKj88JiaDKaXCpe9lEs",
  authDomain: "lizaa-3882a.firebaseapp.com",
  projectId: "lizaa-3882a",
  storageBucket: "lizaa-3882a.appspot.com",
  messagingSenderId: "112984586052",
  appId: "1:112984586052:web:7a4489d6016d05e857c911"
});

const messaging = firebase.messaging();

// Этот метод срабатывает, когда сайт закрыт, но приходит уведомление
messaging.onBackgroundMessage((payload) => {
  console.log('Получено фоновое сообщение:', payload);
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
