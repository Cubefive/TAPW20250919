export function initNotifications(notificationSystem) {
  const instance = {
    notificationSystem,
    container: null,
    mount(containerElement) {
      this.container = document.createElement('div');
      this.container.id = 'notifications';
      containerElement.appendChild(this.container);
      this.render();
    },
    render() {
      this.container.innerHTML = '<p>Notifications will appear here.</p>';
    }
  };
  return instance;
}