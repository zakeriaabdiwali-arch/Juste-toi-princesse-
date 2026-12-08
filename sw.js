self.addEventListener("push", event => {
  let data = {};

  if (event.data) {
    try {
      data = event.data.json();
    } catch {
      data = { body: event.data.text() };
    }
  }

  event.waitUntil(
    self.registration.showNotification(
      data.title || "Juste toi, princesse ❤️",
      {
        body: data.body || "Une attention t'attend...",
        tag: "princesse-" + Date.now()
      }
    )
  );
});

self.addEventListener("notificationclick", event => {
  event.notification.close();

  event.waitUntil(
    clients.openWindow(
      "https://zakeriaabdiwali-arch.github.io/Juste-toi-princesse-/"
    )
  );
});
