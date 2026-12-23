importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyC3duLV5WXUcajyDKj88JiaDKaXCpe9lEs",
  authDomain: "lizaa-3882a.firebaseapp.com",
  databaseURL: "https://lizaa-3882a-default-rtdb.firebaseio.com/",
  projectId: "lizaa-3882a",
  storageBucket: "lizaa-3882a.appspot.com",
  messagingSenderId: "112984586052",
  appId: "1:112984586052:web:7a4489d6016d05e857c911"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log('Фоновое сообщение:', payload);

  const title = (payload.data && payload.data.title) || (payload.notification && payload.notification.title) || 'Уведомление';
  const body = (payload.data && payload.data.body) || (payload.notification && payload.notification.body) || '';

  self.registration.showNotification(title, {
    body: body,
    icon: '/icon.png' // если есть иконка, иначе можно удалить строку
  });
});
