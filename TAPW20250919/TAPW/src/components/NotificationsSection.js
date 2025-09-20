export function initNotificationsSection() {
  const container = document.createElement('div');
  container.id = 'notificationsSection';
  container.className = 'section';
  container.innerHTML = `
    <h2>Notifications</h2>
    <button id="exportNotificationsBtn" class="btn">Export Notifications to Excel</button>
    <ul id="notificationList"></ul>
  `;
  // The notification list is updated externally by your notifications system
  // You can add event listener for export button if needed here
  return container;
}